import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ChannelAccountsCard from '../components/business/ChannelAccountsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

// C8 until the Google app review (C0): the salon's Gmail through Google's SMTP and an app password
const caps = { can_start_conversation: true, reply_window_hours: null, needs_template: false, max_length: null }
const providers: Schema<'ChannelProviderOut'>[] = [
  { channel: 'email', provider: 'smtp', credential_fields: ['host', 'port', 'username', 'password'], capabilities: caps },
]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/channels/accounts') return { data: { keys_available: true, accounts: [] } }
    if (url === '/channels/providers') return { data: providers }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.put).mockResolvedValue({ data: {} })
})

it('connects Gmail with only the address and an app password', async () => {
  renderWithProviders(<ChannelAccountsCard />)
  await screen.findByRole('option', { name: 'Email · Gmail (app password)' })
  await userEvent.selectOptions(screen.getByLabelText('Channel'), 'email:gmail')
  expect(screen.queryByLabelText('SMTP server')).not.toBeInTheDocument()
  expect(screen.getByText(/myaccount.google.com\/apppasswords/)).toBeInTheDocument()
  await userEvent.type(screen.getByLabelText('Sender'), ' Salon.Linie@gmail.com ')
  const password = screen.getByLabelText('Google app password')
  expect(password).toHaveAttribute('type', 'password')
  await userEvent.type(password, 'abcd efgh ijkl mnop')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/channels/accounts', {
    channel: 'email', provider: 'smtp', sender: 'Salon.Linie@gmail.com',
    credentials: { host: 'smtp.gmail.com', port: '587', username: 'Salon.Linie@gmail.com', password: 'abcdefghijklmnop' },
  }))
})
