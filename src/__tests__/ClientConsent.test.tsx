import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientConsent from '../components/clients/ClientConsent'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

let consent: Schema<'MarketingConsentOut'> | null
let history: Schema<'MarketingConsentEventOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  consent = { status: 'subscribed', channel: 'email', source: 'public_booking', source_ref: '17',
    subscribed_at: '2026-12-01T10:00:00Z', revoked_at: null, revoked_source: null }
  history = [{ action: 'subscribed', channel: 'email', source: 'public_booking', source_ref: '17',
    wording: 'booking.marketingConsent', campaign_id: null, created_at: '2026-12-01T10:00:00Z' }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/clients/5/marketing-consent') {
      if (consent === null) throw apiError(404, 'no consent')
      return { data: consent }
    }
    if (url === '/businesses/me/clients/5/marketing-consent/history') return { data: history }
    throw new Error(`unexpected ${url}`)
  })
})

it('shows the consent, its history with the wording, and revokes it', async () => {
  vi.mocked(api.post).mockImplementation(async () => {
    consent = { ...consent!, status: 'unsubscribed', revoked_at: '2026-12-07T10:00:00Z', revoked_source: 'owner_request' }
    history = [{ action: 'unsubscribed', channel: 'email', source: 'owner_request', source_ref: null, wording: null,
      campaign_id: null, created_at: '2026-12-07T10:00:00Z' }, ...history]
    return { data: consent }
  })
  renderWithProviders(<ClientConsent clientId={5} />)
  expect(await screen.findByText('Agreed to marketing emails')).toBeInTheDocument()
  const journal = screen.getByRole('list', { name: 'Consent history' })
  expect(within(journal).getByText(/Agreed · online booking/)).toBeInTheDocument()
  expect(within(journal).getByText(/I agree to receive offers and news from the salon/)).toBeInTheDocument()

  await userEvent.click(screen.getByRole('button', { name: 'Withdraw consent' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/clients/5/marketing-consent/revoke')
  expect(await screen.findByText('No marketing emails')).toBeInTheDocument()
  expect(within(screen.getByRole('list', { name: 'Consent history' })).getByText(/Withdrew · by the salon/)).toBeInTheDocument()
})

it('says when the client never agreed', async () => {
  consent = null
  history = []
  renderWithProviders(<ClientConsent clientId={5} />)
  expect(await screen.findByText('Never agreed to marketing emails')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Withdraw consent' })).not.toBeInTheDocument()
})
