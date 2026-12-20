import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ChannelAccountsCard from '../components/business/ChannelAccountsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const SID = 'HX' + '0123456789abcdef'.repeat(2)
const whatsapp: Schema<'ChannelAccountOut'> = {
  id: 9, channel: 'whatsapp', provider: 'twilio', sender: '+420777000111', status: 'verified',
  credential_fields: ['account_sid', 'auth_token'], last_error: null,
  delivery_report_url: 'https://api.xtrix.example/public/twilio/9/abc',
  whatsapp_templates: { booking_reminder: { content_sid: SID, variables: ['name', 'when'] } },
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/channels/accounts') return { data: { keys_available: true, accounts: [whatsapp] } }
    if (url === '/channels/providers') return { data: [] }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.put).mockResolvedValue({ data: whatsapp })
})

it('shows the Twilio webhook address under its own label', async () => {
  renderWithProviders(<ChannelAccountsCard />)
  const address = await screen.findByLabelText('Address for incoming messages and statuses (Twilio: “When a message comes in”)')
  expect(address).toHaveValue('https://api.xtrix.example/public/twilio/9/abc')
})

it('edits the WhatsApp templates and sends only the kinds that have one', async () => {
  renderWithProviders(<ChannelAccountsCard />)
  const form = await screen.findByRole('form', { name: 'WhatsApp templates' })
  expect(within(form).getByLabelText('Reminder: ContentSid')).toHaveValue(SID)
  expect(within(form).getByLabelText('Reminder: values in order')).toHaveValue('name, when')
  await userEvent.type(within(form).getByLabelText('Booking cancelled: ContentSid'), 'HX' + 'f'.repeat(32))
  await userEvent.type(within(form).getByLabelText('Booking cancelled: values in order'), 'name,  service')
  await userEvent.click(within(form).getByRole('button', { name: 'Save templates' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/channels/accounts/9/whatsapp-templates', { templates: {
    booking_reminder: { content_sid: SID, variables: ['name', 'when'] },
    booking_cancelled: { content_sid: 'HX' + 'f'.repeat(32), variables: ['name', 'service'] },
  } }))
  expect(await within(form).findByText('Templates saved')).toBeInTheDocument()
})

it('refuses a malformed ContentSid or an unknown value before sending', async () => {
  renderWithProviders(<ChannelAccountsCard />)
  const form = await screen.findByRole('form', { name: 'WhatsApp templates' })
  await userEvent.type(within(form).getByLabelText('Booking made: ContentSid'), 'HX123')
  expect(within(form).getByRole('button', { name: 'Save templates' })).toBeDisabled()
  await userEvent.clear(within(form).getByLabelText('Booking made: ContentSid'))
  await userEvent.type(within(form).getByLabelText('Reminder: values in order'), ', password')
  expect(within(form).getByRole('button', { name: 'Save templates' })).toBeDisabled()
  expect(api.put).not.toHaveBeenCalled()
})
