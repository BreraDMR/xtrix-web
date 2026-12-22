import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import Subscription from '../pages/Subscription'
import { useLocaleStore } from '../store/localeStore'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const assign = vi.fn()
const plan = { id: 1, code: 'admin_month', name: 'Admin', period_days: 30, price: 62, currency: 'EUR', is_trial: false, is_active: true }
const card = {
  id: 3, user_id: 5, plan_id: 1, provider: 'stripe', external_id: 'sub_1', status: 'active', is_trial: false,
  cancel_at_period_end: false, current_period_end: '2027-01-22T10:00:00Z', created_at: '2026-12-22T10:00:00Z',
}

function page(subscription: unknown) {
  vi.mocked(api.get).mockImplementation(routes({
    '/subscriptions/me': subscription,
    '/subscriptions/trial/status': { is_trial: false, has_access: true },
    '/subscriptions/plans?active_only=true': [plan],
    '/subscriptions/history': [],
    '/subscriptions/invoices': [],
  }))
  renderWithProviders(<Subscription />)
}

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  useLocaleStore.setState({ locale: 'ru' })
  signIn({ id: 5, role: 'business_owner', business_id: 1 })
  vi.stubGlobal('location', { ...window.location, assign })
})

afterEach(() => vi.unstubAllGlobals())

describe('card and payments in Stripe', () => {
  it('opens the Stripe portal for a card subscription', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { url: 'https://billing.stripe.test/session/bps_1' } })
    page(card)
    await userEvent.click(await screen.findByRole('button', { name: 'Карта и платежи' }))
    expect(api.post).toHaveBeenCalledWith('/subscriptions/billing-portal')
    await waitFor(() => expect(assign).toHaveBeenCalledWith('https://billing.stripe.test/session/bps_1'))
  })

  it('says why the portal did not open', async () => {
    vi.mocked(api.post).mockRejectedValueOnce(apiError(404, 'HTTP error occurred', { code: 'no_billing_customer' }))
    page(card)
    const button = await screen.findByRole('button', { name: 'Карта и платежи' })
    await userEvent.click(button)
    expect(await screen.findByText('Карта ещё не привязана.')).toBeInTheDocument()

    vi.mocked(api.post).mockRejectedValueOnce(apiError(503, 'HTTP error occurred', { code: 'billing_portal_unavailable' }))
    await userEvent.click(button)
    expect(await screen.findByText('Управление картой сейчас недоступно. Попробуйте позже.')).toBeInTheDocument()
    expect(assign).not.toHaveBeenCalled()
  })

  it('is not offered for a plan paid by invoice or a trial', async () => {
    page({ ...card, provider: null, external_id: null })
    await screen.findByText('Текущая подписка')
    expect(screen.queryByRole('button', { name: 'Карта и платежи' })).not.toBeInTheDocument()
  })
})
