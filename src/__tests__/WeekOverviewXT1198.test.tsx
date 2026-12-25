import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import WeekOverview from '../components/dashboard/WeekOverview'
import api from '../api/client'
import { formatCurrency } from '../utils/currency'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// XT-1198: a visit of several services counts for each of them, its price split by the items' prices -
// the same as the api analytics (money_slices.service_quotes, XT-1163)
vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))
vi.mock('../hooks/useBusinessCurrency', () => ({ useBusinessCurrency: () => 'EUR' }))

const now = new Date().toISOString()
const item = (position: number, service_name: string, price: number | null) =>
  ({ id: position, position, service_name, price, duration_minutes: 30, date_start: now, date_end: now })

function mockVisits(items: unknown[]) {
  vi.mocked(api.get).mockImplementation(routes({
    '/visits/': { items, total: items.length, page: 1, per_page: 100, pages: items.length ? 1 : 0 } }))
}

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

const row = async (name: string) => (await screen.findByText(name)).closest('li')!

it('counts a visit of several services for each of them and splits its price by their prices', async () => {
  mockVisits([
    { id: 1, service_name: 'Cut', status: 'completed', price: 90, date_start: now, client_id: 1, specialist_id: 1,
      items: [item(0, 'Cut', 60), item(1, 'Color', 40)] },
    { id: 2, service_name: 'Color', status: 'completed', price: 50, date_start: now, client_id: 2, specialist_id: 1, items: [] },
  ])
  renderWithProviders(<WeekOverview timeZone="UTC" />)
  const cut = await row('Cut'), color = await row('Color')
  expect(within(cut).getByText(/^1 /)).toBeInTheDocument()
  expect(within(cut).getByText(formatCurrency(54, 'EUR'))).toBeInTheDocument()
  expect(within(color).getByText(/^2 /)).toBeInTheDocument()
  expect(within(color).getByText(formatCurrency(86, 'EUR'))).toBeInTheDocument()
})

it('splits evenly when the items carry no price, and the parts add up to the visit price', async () => {
  mockVisits([{ id: 1, service_name: 'A', status: 'completed', price: 0.1, date_start: now, client_id: 1, specialist_id: 1,
    items: [item(0, 'A', null), item(1, 'B', null), item(2, 'C', null)] }])
  renderWithProviders(<WeekOverview timeZone="UTC" />)
  expect(within(await row('A')).getByText(formatCurrency(0.04, 'EUR'))).toBeInTheDocument()
  expect(within(await row('B')).getByText(formatCurrency(0.03, 'EUR'))).toBeInTheDocument()
  expect(within(await row('C')).getByText(formatCurrency(0.03, 'EUR'))).toBeInTheDocument()
})

it('counts a visit once for a service that appears twice in it', async () => {
  mockVisits([{ id: 1, service_name: 'Nails', status: 'completed', price: 40, date_start: now, client_id: 1, specialist_id: 1,
    items: [item(0, 'Nails', 20), item(1, 'Nails', 20)] }])
  renderWithProviders(<WeekOverview timeZone="UTC" />)
  const nails = await row('Nails')
  expect(within(nails).getByText(/^1 /)).toBeInTheDocument()
  expect(within(nails).getByText(formatCurrency(40, 'EUR'))).toBeInTheDocument()
})
