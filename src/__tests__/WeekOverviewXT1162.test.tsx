import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import WeekOverview from '../components/dashboard/WeekOverview'
import api from '../api/client'
import { formatCurrency } from '../utils/currency'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// XT-1162: the week's top services - a no-show earns nothing, and hidden amounts are not shown as 0.00
vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))
vi.mock('../hooks/useBusinessCurrency', () => ({ useBusinessCurrency: () => 'EUR' }))

const now = new Date().toISOString()
const visit = (id: number, service_name: string, status: string, price: number | null) =>
  ({ id, service_name, status, price, date_start: now, client_id: 1, specialist_id: 1 })

function mockVisits(items: unknown[]) {
  vi.mocked(api.get).mockImplementation(routes({
    '/visits/': { items, total: items.length, page: 1, per_page: 100, pages: items.length ? 1 : 0 } }))
}

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

it('leaves a no-show out of the revenue', async () => {
  mockVisits([visit(1, 'Cut', 'completed', 500), visit(2, 'Cut', 'no_show', 500)])
  renderWithProviders(<WeekOverview timeZone="UTC" />)
  const row = (await screen.findByText('Cut')).closest('li')!
  expect(within(row).getByText(formatCurrency(500, 'EUR'))).toBeInTheDocument()
  expect(within(row).queryByText(formatCurrency(1000, 'EUR'))).not.toBeInTheDocument()
})

it('shows no amount when the amounts are hidden from this person', async () => {
  mockVisits([visit(1, 'Color', 'completed', null), visit(2, 'Color', 'planned', null)])
  renderWithProviders(<WeekOverview timeZone="UTC" />)
  const row = (await screen.findByText('Color')).closest('li')!
  expect(within(row).getByText(/^2 /)).toBeInTheDocument()
  expect(within(row).queryByText(formatCurrency(0, 'EUR'))).not.toBeInTheDocument()
})
