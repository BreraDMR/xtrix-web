import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ServiceMaterials from '../components/services/ServiceMaterials'
import Finance from '../pages/Finance'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), delete: vi.fn() } }))
vi.mock('../components/payments/ServicePayments', () => ({ default: () => null }))

const products = [{ id: 3, name: 'Dye', unit: 'ml', quantity: 500, min_quantity: 0, price_per_unit: 2, currency: 'EUR' },
  { id: 4, name: 'Foil', unit: 'pcs', quantity: 100, min_quantity: 0, price_per_unit: 1, currency: 'EUR' }]

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

describe('material norms of a service (R6)', () => {
  it('lists the norms and saves the whole list', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url === '/services/9/materials') return { data: [{ product_id: 3, product_name: 'Dye', unit: 'ml', quantity: '30.000' }] }
      if (url.startsWith('/products/')) return { data: { items: products, page: 1, per_page: 100, pages: 1, total: 2 } }
      throw new Error(`unexpected ${url}`)
    })
    vi.mocked(api.put).mockResolvedValue({ data: [] })
    renderWithProviders(<ServiceMaterials serviceId={9} />)
    expect(await screen.findByDisplayValue('30')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Add material' }))
    await userEvent.selectOptions(screen.getAllByLabelText('Material')[1], '4')
    await userEvent.type(screen.getAllByLabelText(/Quantity per service/)[1], '2')
    await userEvent.click(screen.getByRole('button', { name: 'Save materials' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/services/9/materials', {
      materials: [{ product_id: 3, quantity: '30' }, { product_id: 4, quantity: '2' }] }))
  })

  it('shows what the used materials cost next to the profit', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url === '/businesses/me') return { data: { id: 1, currency: 'EUR' } }
      if (url === '/expenses/categories') return { data: [] }
      if (url === '/expenses/reports/profit') return { data: { revenue: 100, expenses: 50, profit: 50, profit_margin: 50,
        expenses_by_category: [], daily: [], materials_cost: [{ currency: 'EUR', amount: 12.5 }] } }
      if (url === '/analytics/payments/statistics') return { data: null }
      return { data: { items: [], page: 1, per_page: 100, pages: 0, total: 0 } }
    })
    renderWithProviders(<Finance />)
    expect(await screen.findByText('Materials used')).toBeInTheDocument()
    expect(screen.getByText(/12[.,]50/)).toBeInTheDocument()
  })
})
