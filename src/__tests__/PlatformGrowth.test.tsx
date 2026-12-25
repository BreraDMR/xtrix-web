import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import PlatformStats from '../pages/PlatformStats'
import { renderWithProviders, resetStores, signIn } from '../test/render'
import { useLocaleStore } from '../store/localeStore'

vi.mock('../api/client', () => ({ default: { get: vi.fn() }, signOut: vi.fn() }))

const growth: Schema<'PlatformGrowthOut'> = {
  days: 30, signups: [{ day: '2026-12-20', salons: 1 }, { day: '2026-12-24', salons: 2 }], signups_total: 3,
  trials_started: 5, trials_ended: 2, trials_converted: 1, conversion_rate: 0.5,
  new_paying: 1, active_paying: 4, churned: 1, churn_rate: 0.2,
  revenue: [{ currency: 'CZK', amount: '1495.00' }, { currency: 'EUR', amount: '12.50' }],
}
const stats: Schema<'PlatformStatsOut'> = {
  days: 30, total: 0, page: 1, per_page: 50, pages: 1, items: [],
  totals: { businesses: 0, visits_period: 0, messages_sent: 0, messages_failed: 0, ai_requests: 0, ai_failed: 0, files: 0, file_bytes: 0, errors: 0 },
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'admin' })
  vi.mocked(api.get).mockImplementation(async (url) => ({
    data: url === '/platform/growth' ? growth : url === '/platform/invoices/unpaid' ? [] : stats,
  }))
})

it('shows sign-ups, trial conversion, revenue per currency and churn for the period', async () => {
  renderWithProviders(<PlatformStats />)
  const card = within(await screen.findByRole('region', { name: 'Growth' }))
  expect(api.get).toHaveBeenCalledWith('/platform/growth', { params: { days: 30 } })
  expect(card.getByText('New salons').nextElementSibling).toHaveTextContent('3')
  expect(card.getByText('Trial → paid').nextElementSibling).toHaveTextContent('1 of 2 (50%)')
  expect(card.getByText('Paying now').nextElementSibling).toHaveTextContent('4')
  expect(card.getByText('Churn').nextElementSibling).toHaveTextContent('1 (20%)')
  // money stays in its own currency, never summed across currencies
  expect(card.getByText('1495.00 Kč')).toBeInTheDocument()
  expect(card.getByText('12.50 €')).toBeInTheDocument()
  expect(card.getByRole('list', { name: 'New salons by day' })).toHaveTextContent(/20.*1.*24.*2/s)
})

it('asks for the chosen period', async () => {
  renderWithProviders(<PlatformStats />)
  await screen.findByRole('region', { name: 'Growth' })
  await userEvent.selectOptions(screen.getByLabelText('Period'), '90')
  expect(api.get).toHaveBeenCalledWith('/platform/growth', { params: { days: 90 } })
})

it('shows a dash for rates without a base and speaks Czech', async () => {
  useLocaleStore.setState({ locale: 'cs' })
  vi.mocked(api.get).mockImplementation(async (url) => ({
    data: url === '/platform/growth'
      ? { ...growth, trials_ended: 0, trials_converted: 0, conversion_rate: null, churned: 0, active_paying: 0, churn_rate: null, revenue: [] }
      : url === '/platform/invoices/unpaid' ? [] : stats,
  }))
  renderWithProviders(<PlatformStats />)
  const card = within(await screen.findByRole('region', { name: 'Růst' }))
  expect(card.getByText('Zkušební → placené').nextElementSibling).toHaveTextContent('—')
  expect(card.getByText('Odchod').nextElementSibling).toHaveTextContent('—')
})
