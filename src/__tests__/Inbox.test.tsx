import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import Inbox from '../pages/Inbox'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

const conversations: Schema<'InboxConversationOut'>[] = [
  { id: 1, channel: 'telegram', client_id: 5, client_name: 'Jana Nova', title: 'Jana', last_text: 'Can I come at 10?',
    last_message_at: '2026-12-06T09:00:00Z', unread: 2, ai_paused: false },
  { id: 2, channel: 'telegram', client_id: null, client_name: null, title: 'Olga', last_text: 'Do you do lashes?',
    last_message_at: '2026-12-06T08:00:00Z', unread: 0, ai_paused: false },
]
let messages: Schema<'InboxMessageOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  messages = [{ id: 10, direction: 'in', text: 'Can I come at 10?', status: 'received', error: null,
    created_at: '2026-12-06T09:00:00Z' }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/inbox/conversations') return { data: conversations }
    if (url === '/inbox/conversations/1/messages') return { data: messages }
    throw new Error(`unexpected ${url}`)
  })
})

it('lists conversations with the client or the lead and the unread count', async () => {
  renderWithProviders(<Inbox />)
  const jana = await screen.findByRole('button', { name: /Jana Nova/ })
  expect(within(jana).getByText('2')).toBeInTheDocument()
  const lead = screen.getByRole('button', { name: /Olga/ })
  expect(within(lead).getByText('New contact')).toBeInTheDocument()
})

it('opens a conversation and answers it', async () => {
  vi.mocked(api.post).mockImplementation(async () => {
    const sent = { id: 11, direction: 'out', text: 'Yes, see you!', status: 'sent', error: null, created_at: '2026-12-06T09:01:00Z' }
    messages = [...messages, sent]
    return { data: sent }
  })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  expect(await screen.findByText('Can I come at 10?', { selector: 'p' })).toBeInTheDocument()

  await userEvent.type(screen.getByLabelText('Answer'), 'Yes, see you!')
  await userEvent.click(screen.getByRole('button', { name: 'Send' }))
  expect(api.post).toHaveBeenCalledWith('/inbox/conversations/1/messages', { text: 'Yes, see you!' })
  expect(await screen.findByText('Yes, see you!', { selector: 'p' })).toBeInTheDocument()
  expect(screen.getByLabelText('Answer')).toHaveValue('')
})

it('says when an answer did not go out', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 12, direction: 'out', text: 'Hi', status: 'skipped',
    error: 'salon_bot_unavailable', created_at: '2026-12-06T09:02:00Z' } })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Jana Nova/ }))
  await userEvent.type(await screen.findByLabelText('Answer'), 'Hi')
  await userEvent.click(screen.getByRole('button', { name: 'Send' }))
  expect(await screen.findByText(/did not go out/i)).toBeInTheDocument()
})

it('attaches a new contact to a client card', async () => {
  vi.mocked(api.get).mockImplementation(async (url, config) => {
    if (url === '/inbox/conversations') return { data: conversations }
    if (url === '/inbox/conversations/2/messages') return { data: [] }
    if (url === '/clients/') {
      expect(config?.params).toMatchObject({ name: 'Olg' })
      return { data: { items: [{ id: 9, full_name: 'Olga Kral' }], total: 1, page: 1, per_page: 10, pages: 1 } }
    }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.post).mockResolvedValue({ data: { ...conversations[1], client_id: 9, client_name: 'Olga Kral' } })
  renderWithProviders(<Inbox />)
  await userEvent.click(await screen.findByRole('button', { name: /Olga/ }))
  await userEvent.type(await screen.findByLabelText('Find the client'), 'Olg')
  await userEvent.click(await screen.findByRole('button', { name: 'Olga Kral' }))
  expect(api.post).toHaveBeenCalledWith('/inbox/conversations/2/client', { client_id: 9 })
})
