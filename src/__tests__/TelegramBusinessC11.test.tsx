import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ChannelAccountsCard from '../components/business/ChannelAccountsCard'
import Inbox from '../pages/Inbox'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

// C11: the salon's bot connected to the owner's own Telegram account (Telegram Business)
const bot = (business: Schema<'ChannelAccountOut'>['telegram_business']): Schema<'ChannelAccountOut'> => ({
  id: 4, channel: 'telegram', provider: 'telegram_bot', sender: '@linie_bot', status: 'verified',
  credential_fields: ['bot_token'], last_error: null, telegram_business: business,
})
let account: Schema<'ChannelAccountOut'>

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  account = bot({ status: 'pending', name: 'Lenka', username: 'lenka_linie', can_reply: true })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/channels/accounts') return { data: { keys_available: true, accounts: [account] } }
    if (url === '/channels/providers') return { data: [] }
    if (url === '/inbox/conversations') return { data: [{ id: 5, channel: 'tg_business', client_id: null, client_name: null,
      title: 'Jana Nová', last_text: 'Máte zítra volno?', last_message_at: '2026-12-22T09:00:00Z', unread: 1, ai_paused: false }] }
    if (url === '/inbox/conversations/5/messages') return { data: [] }
    throw new Error(`unexpected ${url}`)
  })
})

it('asks the owner to accept a new connection of a personal account', async () => {
  vi.mocked(api.post).mockImplementation(async () => {
    account = bot({ status: 'active', name: 'Lenka', username: 'lenka_linie', can_reply: true })
    return { data: account }
  })
  renderWithProviders(<ChannelAccountsCard />)
  expect(await screen.findByText(/Lenka \(@lenka_linie\) connected the bot to their Telegram account/)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Accept' }))
  expect(api.post).toHaveBeenCalledWith('/channels/accounts/4/telegram-business/accept')
  expect(await screen.findByText(/Messages to Lenka \(@lenka_linie\) come to the inbox/)).toBeInTheDocument()
})

it('warns when the bot may not reply and lets the owner disconnect', async () => {
  account = bot({ status: 'active', name: 'Lenka', username: null, can_reply: false })
  vi.mocked(api.delete).mockImplementation(async () => { account = bot(null); return { data: null } })
  renderWithProviders(<ChannelAccountsCard />)
  expect(await screen.findByText(/allow the bot to reply/i)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Disconnect personal account' }))
  expect(api.delete).toHaveBeenCalledWith('/channels/accounts/4/telegram-business')
  await waitFor(() => expect(screen.getByText(/Telegram Business → Chatbots/)).toBeInTheDocument())
})

it('marks personal chats in the inbox and explains the closed window', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 50, direction: 'out', text: 'Ano', status: 'skipped',
    error: 'tg_business_window_closed', created_at: '2026-12-23T10:00:00Z' } })
  renderWithProviders(<Inbox />)
  const item = await screen.findByRole('button', { name: /Jana Nová/ })
  expect(within(item).getByText('Telegram (own account)')).toBeInTheDocument()
  await userEvent.click(item)
  await userEvent.type(await screen.findByLabelText('Answer'), 'Ano')
  await userEvent.click(screen.getByRole('button', { name: 'Send' }))
  expect(await screen.findByText(/within 24 hours of the client's last message/)).toBeInTheDocument()
})
