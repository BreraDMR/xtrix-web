import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ChannelAccountsCard from '../components/business/ChannelAccountsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const caps = { can_start_conversation: true, reply_window_hours: null, needs_template: false, max_length: null }
const providers: Schema<'ChannelProviderOut'>[] = [
  { channel: 'email', provider: 'smtp', credential_fields: ['host', 'port', 'username', 'password'], capabilities: caps },
  { channel: 'sms', provider: 'twilio', credential_fields: ['account_sid', 'auth_token'], capabilities: { ...caps, max_length: 1600 } },
]
const smtp: Schema<'ChannelAccountOut'> = {
  id: 7, channel: 'email', provider: 'smtp', sender: 'hello@linie.cz', status: 'unverified',
  credential_fields: ['host', 'password', 'port', 'username'], last_error: null,
}
let accounts: Schema<'ChannelAccountsOut'>

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  accounts = { keys_available: true, accounts: [] }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/channels/accounts') return { data: accounts }
    if (url === '/channels/providers') return { data: providers }
    throw new Error(`unexpected ${url}`)
  })
})

it('saves the salon SMTP with its keys and never shows them back', async () => {
  vi.mocked(api.put).mockImplementation(async () => { accounts = { ...accounts, accounts: [smtp] }; return { data: smtp } })
  renderWithProviders(<ChannelAccountsCard />)

  await screen.findByRole('option', { name: 'Email · own SMTP server' })
  await userEvent.selectOptions(screen.getByLabelText('Channel'), 'email:smtp')
  await userEvent.type(screen.getByLabelText('Sender'), 'hello@linie.cz')
  await userEvent.type(screen.getByLabelText('SMTP server'), 'smtp.linie.cz')
  await userEvent.type(screen.getByLabelText('Port'), '587')
  await userEvent.type(screen.getByLabelText('Login'), 'hello')
  const password = screen.getByLabelText('Password')
  expect(password).toHaveAttribute('type', 'password')
  await userEvent.type(password, 'pa55')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))

  expect(api.put).toHaveBeenCalledWith('/channels/accounts', {
    channel: 'email', provider: 'smtp', sender: 'hello@linie.cz',
    credentials: { host: 'smtp.linie.cz', port: '587', username: 'hello', password: 'pa55' },
  })
  const row = await screen.findByRole('listitem')
  expect(within(row).getByText('hello@linie.cz')).toBeInTheDocument()
  expect(within(row).getByText('Not checked')).toBeInTheDocument()
  expect(screen.queryByDisplayValue('pa55')).not.toBeInTheDocument()
})

it('sends a test message and shows the account as checked', async () => {
  accounts = { ...accounts, accounts: [smtp] }
  vi.mocked(api.post).mockImplementation(async () => {
    const checked = { ...smtp, status: 'verified' }
    accounts = { ...accounts, accounts: [checked] }
    return { data: { result: 'sent', error: null, account: checked } }
  })
  renderWithProviders(<ChannelAccountsCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Send a test' }))
  expect(api.post).toHaveBeenCalledWith('/channels/accounts/7/test')
  expect(await screen.findByText(/test message went to your own email or phone/i)).toBeInTheDocument()
  expect(await screen.findByText('Works')).toBeInTheDocument()
})

it('shows why a test message failed', async () => {
  accounts = { ...accounts, accounts: [smtp] }
  vi.mocked(api.post).mockResolvedValue({
    data: { result: 'failed', error: 'smtp_error:SMTPAuthenticationError', account: { ...smtp, status: 'failed' } },
  })
  renderWithProviders(<ChannelAccountsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Send a test' }))
  expect(await screen.findByText(/smtp_error:SMTPAuthenticationError/)).toBeInTheDocument()
})

it('removes an account', async () => {
  accounts = { ...accounts, accounts: [smtp] }
  vi.mocked(api.delete).mockImplementation(async () => { accounts = { ...accounts, accounts: [] }; return { data: null } })
  renderWithProviders(<ChannelAccountsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Remove' }))
  expect(api.delete).toHaveBeenCalledWith('/channels/accounts/7')
  await waitFor(() => expect(screen.queryByRole('listitem')).not.toBeInTheDocument())
})

it('stays hidden when the server can not keep keys', async () => {
  accounts = { keys_available: false, accounts: [] }
  const { container } = renderWithProviders(<ChannelAccountsCard />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})

it('shows where BulkGate sends its delivery reports', async () => {
  accounts = { ...accounts, accounts: [{
    id: 8, channel: 'sms', provider: 'bulkgate', sender: 'Linie', status: 'verified',
    credential_fields: ['application_id', 'application_token'], last_error: null,
    delivery_report_url: 'https://api.xtrix.cz/public/bulkgate/8/abc',
  }] }
  renderWithProviders(<ChannelAccountsCard />)
  expect(await screen.findByText(/SMS · BulkGate/)).toBeInTheDocument()
  expect(screen.getByLabelText('Address for delivery reports')).toHaveValue('https://api.xtrix.cz/public/bulkgate/8/abc')
})
