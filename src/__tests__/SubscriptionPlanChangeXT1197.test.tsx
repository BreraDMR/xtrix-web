import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Subscription from '../pages/Subscription'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// XT-1197: an in-place plan change keeps the billing interval (Stripe would move the date and charge at once) and
// never applies to an offer subscription. The page offers the switch only where the api allows it.
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const month = { id: 1, code: 'solo_month', name: 'Solo', period_days: 30, price: 20, currency: 'EUR', is_trial: false, is_active: true }
const pro = { ...month, id: 2, code: 'solo_pro', name: 'Solo pro', price: 30 }
const year = { ...month, id: 3, code: 'solo_year', name: 'Solo year', price: 200, period_days: 365 }

function paying(extra: Record<string, unknown> = {}) {
  vi.mocked(api.get).mockImplementation(routes({
    '/subscriptions/me': { id: 9, user_id: 7, plan_id: 1, status: 'active', is_trial: false, provider: 'stripe',
      cancel_at_period_end: false, created_at: '2026-12-01T10:00:00', current_period_end: '2027-01-01T10:00:00', ...extra },
    '/subscriptions/trial/status': { is_trial: false, has_access: true },
    '/subscriptions/plans?active_only=true': [month, pro, year],
    '/subscriptions/history': [],
  }))
}

beforeEach(() => { vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'specialist' }) })

it('offers the switch only to a plan with the same billing interval', async () => {
  paying()
  renderWithProviders(<Subscription />)
  const switches = await screen.findAllByRole('button', { name: /switch to this plan/i })
  expect(switches).toHaveLength(1)
  const yearCard = screen.getByRole('heading', { name: 'Solo year' }).parentElement as HTMLElement
  expect(yearCard.querySelector('button')).toBeDisabled()
  expect(yearCard).toHaveTextContent(/monthly and yearly billing/i)
})

it('keeps the support hint for an offer subscription', async () => {
  paying({ offer_code: 'SPRING' })
  renderWithProviders(<Subscription />)
  expect(await screen.findByText(/write to/i)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /switch to this plan/i })).not.toBeInTheDocument()
})
