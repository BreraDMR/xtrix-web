import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import PilotSubscription from '../components/subscription/PilotSubscription'
import type { WorkspaceAccess } from '../hooks/useWorkspaceAccess'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn() } }))

const catalog: Schema<'MessagingCatalogOut'> = {
  version: '2026-12-k1',
  channels: [
    { channel: 'email', billing: 'included', provider: null, unit_costs: [], provider_fee: null },
    { channel: 'telegram', billing: 'included', provider: null, unit_costs: [], provider_fee: null },
    { channel: 'whatsapp', billing: 'provider_account', provider: 'twilio', provider_fee: { price: '0.005', currency: 'USD' },
      unit_costs: [{ country: 'CZ', currency: 'EUR', price_from: '0.0175', price_to: '0.0175', purpose: 'service' }] },
    { channel: 'sms', billing: 'prepaid_packs', provider: null, provider_fee: null,
      unit_costs: [{ country: 'CZ', currency: 'CZK', price_from: '1.30', price_to: '1.63', purpose: null }] },
  ],
  kinds: [
    { kind: 'booking_reminder', purpose: 'service', channels: ['email', 'telegram', 'whatsapp', 'sms'] },
    { kind: 'campaign', purpose: 'marketing', channels: ['email', 'telegram'] },
  ],
}

const access = { crm_mode: 'full', trial_end: null, read_only_until: null, can_export: true, can_use_ai: true,
  can_manage_billing: true, checkout_available: false, pilot_mode: true, reason: null } as WorkspaceAccess

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({
    '/offers/messaging': catalog,
    '/subscriptions/usage': { crm: { visits: 1, active_clients: 1, limit: 100 }, ai: { daily_requests_used: 0, daily_requests_limit: 20 } },
  }))
})

it('shows messaging next to CRM and AI with what each channel costs and how it is paid', async () => {
  renderWithProviders(<PilotSubscription access={access} />)
  await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Choose a product' }), 'messaging')

  const whatsapp = (await screen.findByRole('heading', { name: 'WhatsApp' })).closest('article')!
  expect(within(whatsapp).getByText(/own Twilio account; Twilio bills/)).toBeInTheDocument()
  expect(within(whatsapp).getByText(/Czechia/)).toBeInTheDocument()
  expect(within(whatsapp).getByText(/€0\.0175/)).toBeInTheDocument()
  expect(within(whatsapp).getByText(/\$0\.005/)).toBeInTheDocument()

  const sms = screen.getByRole('heading', { name: 'SMS' }).closest('article')!
  expect(within(sms).getByText(/Bought here in packs/)).toBeInTheDocument()
  expect(within(sms).getByText(/1\.30.*1\.63/)).toBeInTheDocument()
  expect(sms).not.toHaveTextContent(/BulkGate|account/)

  const email = screen.getByRole('heading', { name: 'Email' }).closest('article')!
  expect(within(email).getByText('Included in the subscription')).toBeInTheDocument()
  expect(screen.queryByText(/No plans are available/)).not.toBeInTheDocument()
})

it('lists every kind of message with its purpose and channels', async () => {
  renderWithProviders(<PilotSubscription access={access} />)
  await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Choose a product' }), 'messaging')
  const table = await screen.findByRole('table')
  const reminder = within(table).getByRole('row', { name: /Visit reminder/ })
  expect(within(reminder).getByText('Service')).toBeInTheDocument()
  expect(within(reminder).getByText(/Email, Telegram, WhatsApp, SMS/)).toBeInTheDocument()
  const campaign = within(table).getByRole('row', { name: /Campaign/ })
  expect(within(campaign).getByText(/Marketing/)).toBeInTheDocument()
})

it('says where to connect an own account: WhatsApp needs one, SMS may have one', async () => {
  renderWithProviders(<PilotSubscription access={access} />)
  await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Choose a product' }), 'messaging')
  expect(await screen.findByText(/connect your own account/i)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /salon page/ })).toHaveAttribute('href', '/app/business')
})
