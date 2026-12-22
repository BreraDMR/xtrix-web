import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import Inbox from '../pages/Inbox'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// R14: the master writes in their language, the client reads in theirs; the original stays.
const conversation: Schema<'InboxConversationOut'> = {
  id: 1, channel: 'telegram', client_id: 5, client_name: 'Lan', title: 'Lan', last_text: 'Chào chị, 10:30 được không?',
  last_message_at: '2026-12-22T09:00:00Z', unread: 1, ai_paused: false, client_language: 'vi',
}
const incoming: Schema<'InboxMessageOut'> = {
  id: 10, direction: 'in', text: 'Chào chị, 10:30 được không?', status: 'received', error: null,
  created_at: '2026-12-22T09:00:00Z', translation: null, translation_language: null, original_text: null,
}
let settings: Schema<'TranslationSettingsOut'>

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  settings = { enabled: true, language: 'en', languages: ['vi', 'en', 'cs'] }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/inbox/conversations') return { data: [conversation] }
    if (url === '/inbox/conversations/1/messages') return { data: [incoming] }
    if (url === '/inbox/translation-settings') return { data: settings }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.put).mockImplementation(async (_url, body) => {
    settings = { ...settings, ...(body as object) }
    return { data: settings }
  })
})

it('the salon turns translation on and the person picks their language', async () => {
  settings = { enabled: false, language: null, languages: ['vi', 'en', 'cs'] }
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('checkbox', { name: 'Translate chats' }))
  expect(api.put).toHaveBeenCalledWith('/inbox/translation-settings', { enabled: true })
  await userEvent.selectOptions(await screen.findByLabelText('I write in'), 'vi')
  expect(api.put).toHaveBeenLastCalledWith('/inbox/translation-settings', { language: 'vi' })
})

it("shows the client's message translated, the original on request", async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { ...incoming, translation: 'Hi, is 10:30 ok?', translation_language: 'en' } })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Lan/ }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/inbox/conversations/1/messages/10/translate'))
  expect(await screen.findByText('Hi, is 10:30 ok?', { selector: 'p' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Original' }))
  expect(screen.getByText('Chào chị, 10:30 được không?', { selector: 'p' })).toBeInTheDocument()
})

it('translates the answer first and sends a changed time only knowingly', async () => {
  const translated = { ...incoming, translation: 'Hi, is 10:30 ok?', translation_language: 'en' }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/inbox/conversations') return { data: [conversation] }
    if (url === '/inbox/conversations/1/messages') return { data: [translated] }
    if (url === '/inbox/translation-settings') return { data: settings }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.post).mockImplementation(async (url) => {
    if (url === '/inbox/conversations/1/translation-preview') {
      return { data: { translation: 'Hẹn gặp lúc 15:00.', language: 'vi', mismatches: ['14:00'] } }
    }
    return { data: { id: 11, direction: 'out', text: 'Hẹn gặp lúc 15:00.', original_text: 'See you at 14:00.',
      status: 'sent', error: null, created_at: '2026-12-22T09:01:00Z' } }
  })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Lan/ }))
  await userEvent.type(await screen.findByLabelText('Answer'), 'See you at 14:00.')
  await userEvent.click(screen.getByRole('button', { name: 'Translate' }))
  expect(api.post).toHaveBeenCalledWith('/inbox/conversations/1/translation-preview', { text: 'See you at 14:00.' })
  expect(await screen.findByText('Hẹn gặp lúc 15:00.')).toBeInTheDocument()
  expect(screen.getByRole('alert')).toHaveTextContent('14:00')
  expect(screen.queryByRole('button', { name: 'Send translation' })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Send anyway' }))
  expect(api.post).toHaveBeenLastCalledWith('/inbox/conversations/1/messages', {
    text: 'See you at 14:00.', translation: 'Hẹn gặp lúc 15:00.', accept_mismatches: true })
})

it('staff choose the language they write in, the switch for the salon stays with the owner', async () => {
  signIn({ id: 3, role: 'employee', employer_id: 2 })
  renderWithProviders(<Inbox />)
  expect(await screen.findByRole('checkbox', { name: 'Translate chats' })).toBeDisabled()
  await userEvent.selectOptions(await screen.findByLabelText('I write in'), 'vi')
  expect(api.put).toHaveBeenLastCalledWith('/inbox/translation-settings', { language: 'vi' })
})
