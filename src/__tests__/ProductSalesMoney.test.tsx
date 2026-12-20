import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Finance from '../pages/Finance'
import Dashboard from '../pages/Dashboard'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), delete: vi.fn() } }))
vi.mock('../components/payments/ServicePayments', () => ({ default: () => null }))

const report = (product_sales: number | null) => ({ revenue: 100, product_sales, expenses: 30, profit: 120, profit_margin: 80,
  expenses_by_category: [], by_currency: [], daily: [] })

function serve(product_sales: number | null) {
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': { id: 1, currency: 'EUR' }, '/expenses/categories': [],
    '/expenses/reports/profit': report(product_sales) }))
}

// I4: without this line the profit doesn't add up for a salon that also sells products
describe('product sales next to the revenue', () => {
  beforeEach(() => { vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner', business_id: 1 }) })

  it('shows them on the finance page', async () => {
    serve(50)
    renderWithProviders(<Finance />)
    expect((await screen.findByText('Product sales')).closest('div')?.parentElement).toHaveTextContent('50')
  })

  it('shows them in the month on the dashboard', async () => {
    serve(50)
    renderWithProviders(<Dashboard />)
    expect((await screen.findByText('Product sales')).parentElement).toHaveTextContent('50')
  })

  it('leaves the line out for a salon that sells nothing', async () => {
    serve(0)
    renderWithProviders(<Finance />)
    await screen.findByText('Profit Margin')
    expect(screen.queryByText('Product sales')).not.toBeInTheDocument()
  })
})
