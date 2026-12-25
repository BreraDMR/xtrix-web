import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import Inbox from '../pages/Inbox'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

let conversations: Schema<'InboxConversationOut'>[]
let messages: Schema<'InboxMessageOut'>[]
let settings: Schema<'AiSettingsOut'> | null

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  conversations = [
    { id: 1, channel: 'whatsapp', client_id: 5, client_name: 'Jana Nova', title: 'Jana', last_text: 'Any time on Friday?',
      last_message_at: '2026-12-06T09:00:00Z', unread: 1, ai_paused: false },
  ]
  messages = [
    { id: 10, direction: 'in', text: 'Any time on Friday?', status: 'received', error: null, created_at: '2026-12-06T09:00:00Z' },
    { id: 11, direction: 'out', text: 'Friday at 10:00 or 14:30.', status: 'suggested', error: null,
      created_at: '2026-12-06T09:00:30Z' },
  ]
  settings = { enabled: true, mode: 'suggest' }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/inbox/conversations') return { data: conversations }
    if (url === '/inbox/conversations/1/messages') return { data: messages }
    if (url === '/inbox/ai-settings') {
      if (settings === null) throw Object.assign(new Error('forbidden'), { response: { status: 403 } })
      return { data: settings }
    }
    throw new Error(`unexpected ${url}`)
  })
})

it('switches the AI administrator between suggesting and answering by itself', async () => {
  vi.mocked(api.put).mockImplementation(async (_url, body) => {
    settings = { enabled: true, mode: (body as Schema<'AiSettingsIn'>).mode }
    return { data: settings }
  })
  renderWithProviders(<Inbox />)
  const suggest = await screen.findByRole('radio', { name: /Suggests answers/ })
  expect(suggest).toBeChecked()
  await userEvent.click(screen.getByRole('radio', { name: /Answers by itself/ }))
  expect(api.put).toHaveBeenCalledWith('/inbox/ai-settings', { mode: 'auto' })
  expect(await screen.findByRole('radio', { name: /Answers by itself/ })).toBeChecked()
})

it('shows nothing about the AI when the salon does not have it', async () => {
  settings = { enabled: false, mode: 'suggest' }
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  await screen.findByText('Any time on Friday?', { selector: 'p' })
  expect(screen.queryByRole('radio', { name: /Suggests answers/ })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Take over from the AI' })).not.toBeInTheDocument()
})

it('sends the AI suggestion as it is', async () => {
  vi.mocked(api.post).mockImplementation(async (url) => {
    messages = messages.map((item) => (item.id === 11 ? { ...item, status: 'sent' } : item))
    return { data: messages[1], url }
  })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  const suggestion = (await screen.findByText('Friday at 10:00 or 14:30.', { selector: 'p' })).closest('div')!
  expect(within(suggestion).getByText('AI suggestion')).toBeInTheDocument()
  expect(within(suggestion).queryByText(/not sent/)).not.toBeInTheDocument()
  await userEvent.click(within(suggestion).getByRole('button', { name: 'Send suggestion' }))
  expect(api.post).toHaveBeenCalledWith('/inbox/conversations/1/messages/11/send', {})
  expect(await screen.findByText('Friday at 10:00 or 14:30.', { selector: 'p' })).toBeInTheDocument()
  expect(screen.queryByText('AI suggestion')).not.toBeInTheDocument()
})

it('edits the AI suggestion before sending it', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { ...messages[1], text: 'Friday at 14:30.', status: 'sent' } })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  await userEvent.click(await screen.findByRole('button', { name: 'Edit suggestion' }))
  const answer = screen.getByLabelText('Answer')
  expect(answer).toHaveValue('Friday at 10:00 or 14:30.')
  await userEvent.clear(answer)
  await userEvent.type(answer, 'Friday at 14:30.')
  await userEvent.click(screen.getByRole('button', { name: 'Send' }))
  expect(api.post).toHaveBeenCalledWith('/inbox/conversations/1/messages/11/send', { text: 'Friday at 14:30.' })
  expect(api.post).not.toHaveBeenCalledWith('/inbox/conversations/1/messages', expect.anything())
})

it('takes the conversation over from the AI and gives it back', async () => {
  vi.mocked(api.post).mockImplementation(async (_url, body) => {
    conversations = [{ ...conversations[0], ai_paused: (body as Schema<'AiPauseIn'>).paused }]
    return { data: conversations[0] }
  })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  await userEvent.click(await screen.findByRole('button', { name: 'Take over from the AI' }))
  expect(api.post).toHaveBeenCalledWith('/inbox/conversations/1/ai', { paused: true })
  expect(await screen.findByText(/The AI does not answer in this conversation/)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Give back to the AI' }))
  expect(api.post).toHaveBeenCalledWith('/inbox/conversations/1/ai', { paused: false })
  expect(await screen.findByRole('button', { name: 'Take over from the AI' })).toBeInTheDocument()
})

it('keeps the inbox working for staff who cannot see the AI settings', async () => {
  settings = null
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  expect(await screen.findByText('Any time on Friday?', { selector: 'p' })).toBeInTheDocument()
  expect(screen.queryByRole('radio', { name: /Suggests answers/ })).not.toBeInTheDocument()
})

it('lets staff send the AI suggestions but not change the mode', async () => {
  signIn({ id: 3, role: 'employee', employer_id: 2 })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  const suggestion = (await screen.findByText('Friday at 10:00 or 14:30.', { selector: 'p' })).closest('div')!
  expect(within(suggestion).getByRole('button', { name: 'Send suggestion' })).toBeInTheDocument()
  expect(screen.queryByRole('radio', { name: /Suggests answers/ })).not.toBeInTheDocument()
})
