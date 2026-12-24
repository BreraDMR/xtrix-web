import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ChannelAccountsCard from '../components/business/ChannelAccountsCard'
import Inbox from '../pages/Inbox'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

// C12: the salon's own Instagram account through its own Meta app
const instagram = {
  id: 7, channel: 'instagram', provider: 'meta_instagram', sender: '17841400000000001', status: 'unverified',
  credential_fields: ['access_token', 'app_secret'], last_error: null,
  delivery_report_url: 'https://api.xtrix.example/public/instagram/7/abc',
  webhook_verify_token: 'verify-123', whatsapp_templates: null,
} as Schema<'ChannelAccountOut'>

const conversation: Schema<'InboxConversationOut'> = {
  id: 3, channel: 'instagram', client_id: null, client_name: null, title: 'Instagram 223334',
  last_text: 'Máte volno v sobotu?', last_message_at: '2026-12-22T09:00:00Z', unread: 1, ai_paused: false,
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/channels/accounts') return { data: { keys_available: true, accounts: [instagram] } }
    if (url === '/channels/providers') return { data: [] }
    if (url === '/inbox/conversations') return { data: [conversation] }
    if (url === '/inbox/conversations/3/messages') return { data: [{ id: 30, direction: 'in', text: 'Máte volno v sobotu?',
      status: 'received', error: null, created_at: '2026-12-21T09:00:00Z' }] }
    throw new Error(`unexpected ${url}`)
  })
})

it('shows the Meta webhook address and the verify token to paste into the app', async () => {
  renderWithProviders(<ChannelAccountsCard />)
  expect(await screen.findByText('Instagram Direct · salon\'s Meta app')).toBeInTheDocument()
  expect(screen.getByLabelText(/Callback URL for the Meta app/)).toHaveValue('https://api.xtrix.example/public/instagram/7/abc')
  expect(screen.getByLabelText(/Verify token/)).toHaveValue('verify-123')
})

it('marks the channel in the inbox and explains the closed 24-hour window', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 31, direction: 'out', text: 'Ano', status: 'skipped',
    error: 'instagram_window_closed', created_at: '2026-12-22T10:00:00Z' } })
  renderWithProviders(<Inbox />)
  const item = await screen.findByRole('button', { name: /Instagram 223334/ })
  expect(within(item).getByText('Instagram Direct')).toBeInTheDocument()
  await userEvent.click(item)
  await userEvent.type(await screen.findByLabelText('Answer'), 'Ano')
  await userEvent.click(screen.getByRole('button', { name: 'Send' }))
  expect(await screen.findByText(/only within 24 hours of the client's last message/)).toBeInTheDocument()
})
