import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import api from '../api/client'
import type { Schema } from '../api/types'
import PlatformShell from '../components/platform/PlatformShell'
import PlatformStats from '../pages/PlatformStats'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn() }, signOut: vi.fn() }))

const row = (over: Partial<Schema<'PlatformSalonStats'>>): Schema<'PlatformSalonStats'> => ({
  business_id: 1, name: 'Linie', is_demo: false, created_at: '2026-11-22T10:00:00Z', owner_email: 'owner@example.com',
  staff: 3, clients: 120, visits_period: 45, visits_total: 300, messages_sent: 80, messages_failed: 2,
  ai_requests: 15, ai_failed: 1, files: 4, file_bytes: 3 * 1024 * 1024, errors: 3, ...over,
})

const page = (items: Schema<'PlatformSalonStats'>[]): Schema<'PlatformStatsOut'> => ({
  days: 30, total: items.length, page: 1, per_page: 50, pages: 1, items,
  totals: { businesses: items.length, visits_period: 45, messages_sent: 80, messages_failed: 2, ai_requests: 15,
    ai_failed: 1, files: 4, file_bytes: 3 * 1024 * 1024, errors: 3 },
})

// the growth card asks for its own numbers (XT-1154)
const growth: Schema<'PlatformGrowthOut'> = {
  days: 30, signups: [], signups_total: 0, trials_started: 0, trials_ended: 0, trials_converted: 0, conversion_rate: null,
  new_paying: 0, active_paying: 0, churned: 0, churn_rate: null, revenue: [],
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'admin' })
  const stats = page([row({}), row({ business_id: 2, name: 'Demo salon', is_demo: true, errors: 0 })])
  // the page also asks for transfer invoices waiting for the money; none here
  vi.mocked(api.get).mockImplementation(async (url) => ({
    data: url === '/platform/invoices/unpaid' ? [] : url === '/platform/growth' ? growth : stats,
  }))
})

it('lists every salon with its load for the period', async () => {
  renderWithProviders(<PlatformStats />)

  expect(await screen.findByRole('heading', { name: 'Platform statistics' })).toBeInTheDocument()
  expect(api.get).toHaveBeenCalledWith('/platform/stats', { params: { days: 30, sort: 'visits_period', page: 1, per_page: 50 } })
  const linie = await screen.findByRole('row', { name: /Linie/ })
  expect(within(linie).getByText('owner@example.com')).toBeInTheDocument()
  expect(within(linie).getByText('3 MB')).toBeInTheDocument()
  expect(within(screen.getByRole('row', { name: /Demo salon/ })).getByText('demo')).toBeInTheDocument()
  expect(screen.getByText('Salons')).toBeInTheDocument()
})

it('changes the period and the order', async () => {
  renderWithProviders(<PlatformStats />)
  await screen.findByRole('row', { name: /Linie/ })

  await userEvent.selectOptions(screen.getByLabelText('Period'), '7')
  await userEvent.selectOptions(screen.getByLabelText('Sort by'), 'errors')
  expect(api.get).toHaveBeenLastCalledWith('/platform/stats', { params: { days: 7, sort: 'errors', page: 1, per_page: 50 } })
})

it('tells others the page is for platform admins only', async () => {
  signIn({ id: 2, role: 'business_owner' })
  renderWithProviders(<PlatformStats />)
  expect(await screen.findByText('Only platform admins can see this page.')).toBeInTheDocument()
  expect(api.get).not.toHaveBeenCalled()
})

it('gives a platform admin the statistics and no salon workspace', async () => {
  renderWithProviders(<MemoryRouter initialEntries={['/app/clients']}><PlatformShell /></MemoryRouter>, { router: false })
  expect(await screen.findByRole('heading', { name: 'Platform statistics' })).toBeInTheDocument()
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
})
