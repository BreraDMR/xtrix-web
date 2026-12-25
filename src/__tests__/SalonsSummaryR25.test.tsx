import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import SalonsSummaryPanel from '../components/analytics/SalonsSummaryPanel'
import Analytics from '../pages/Analytics'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

// R25 (I2): an owner of several salons sees them side by side in the analytics
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

const summary = {
  date_from: '2026-12-01', date_to: '2026-12-31',
  salons: [
    { id: 1, name: 'Alpha', active: true, visits: { total: 7, completed: 4, no_show: 1, cancelled: 1 },
      revenue: [{ currency: 'CZK', amount: '900.00' }, { currency: 'EUR', amount: '20.00' }], new_clients: 0 },
    { id: 2, name: 'Beta', active: false, visits: { total: 1, completed: 1, no_show: 0, cancelled: 0 },
      revenue: [], new_clients: 3 },
  ],
  totals: { visits: { total: 8, completed: 5, no_show: 1, cancelled: 1 },
    revenue: [{ currency: 'CZK', amount: '900.00' }, { currency: 'EUR', amount: '20.00' }], new_clients: 3 },
}

function mockApi(salons: { id: number; name: string; active: boolean }[]) {
  vi.mocked(api.get).mockImplementation((url: string) => {
    const data: Record<string, unknown> = {
      '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
      '/businesses/mine': salons,
      '/analytics/salons-summary': summary,
    }
    if (url in data) return Promise.resolve({ data: data[url] })
    if (url.startsWith('/analytics/retention/metrics')) return Promise.resolve({ data: {
      total_clients: 4, returning_clients: 2, retention_rate: 50, churn_rate: 50, average_visits_per_client: 1.5 } })
    return Promise.reject(new Error(`unexpected GET ${url}`))
  })
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

describe('summary across salons (R25)', () => {
  it('shows each salon and the totals per currency for the period', async () => {
    mockApi([])
    renderWithProviders(<SalonsSummaryPanel dateFrom="2026-12-01" dateTo="2026-12-31" />)
    const table = await screen.findByRole('table', { name: 'All salons' })
    const alpha = within(table).getByText('Alpha').closest('tr')!
    expect(within(alpha).getByText('900.00 Kč, 20.00 €')).toBeInTheDocument()
    expect(within(alpha).getByText('7')).toBeInTheDocument()
    const beta = within(table).getByText('Beta').closest('tr')!
    expect(within(beta).getByText('—')).toBeInTheDocument()
    expect(within(beta).getByText('3')).toBeInTheDocument()
    const total = within(table).getByText('Total').closest('tr')!
    expect(within(total).getByText('8')).toBeInTheDocument()
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/analytics/salons-summary',
      { params: { date_from: '2026-12-01', date_to: '2026-12-31' } }))
  })

  it('offers the tab only to an owner of two or more salons', async () => {
    mockApi([{ id: 1, name: 'Alpha', active: true }, { id: 2, name: 'Beta', active: false }])
    const { unmount } = renderWithProviders(<Analytics />)
    expect(await screen.findByRole('tab', { name: 'All salons' })).toBeInTheDocument()
    unmount()
    mockApi([{ id: 1, name: 'Alpha', active: true }])
    renderWithProviders(<Analytics />)
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/mine'))
    expect(screen.queryByRole('tab', { name: 'All salons' })).not.toBeInTheDocument()
  })
})
