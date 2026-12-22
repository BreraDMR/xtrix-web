import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import StockCard from '../components/inventory/StockCard'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const products = [
  { id: 7, business_id: 1, name: 'Hair oil', unit: 'pcs', quantity: 10, min_quantity: 0, price_per_unit: 250, is_active: true },
  { id: 8, business_id: 1, name: 'Wax', unit: 'pcs', quantity: 3, min_quantity: 0, price_per_unit: null, is_active: true },
] as never

const sale = { id: 31, product_id: 7, quantity: '2', unit_price: '250', total: '500', currency: 'CZK', payment_method: 'card',
  sold_at: '2030-05-03T10:00:00Z', voided: false }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/stock/locations') return { data: [{ id: 4, name: 'Reception' }] }
    if (url === '/stock/movements') return { data: [
      { id: 1, product_id: 7, kind: 'receipt', quantity: '5', unit_cost: '120.50', currency: 'CZK', supplier: 'Wella', occurred_at: '2030-05-02T10:00:00Z' }] }
    if (url === '/stock/sales') return { data: [sale] }
    if (url === '/stock/products/7') return { data: { product_id: 7, total: '10', levels: [
      { location_id: null, quantity: '6' }, { location_id: 4, name: 'Reception', quantity: '4' }] } }
    throw new Error(`unexpected ${url}`)
  })
})

it('shows the locations, the journal and the sales', async () => {
  renderWithProviders(<StockCard products={products} canManage />)
  expect(await screen.findByText('Reception')).toBeInTheDocument()
  expect(await screen.findByText(/Wella/)).toBeInTheDocument()
  expect(within(screen.getByRole('region', { name: 'Stock journal' })).getByText(/Receipt/)).toBeInTheDocument()
  const sales = screen.getByRole('region', { name: 'Sales' })
  expect(within(sales).getByText(/Hair oil/)).toBeInTheDocument()
  // the sign like every other amount, not the code
  expect(within(sales).getByText(/500\.00 Kč/)).toBeInTheDocument()
})

it('adds a location', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 5, name: 'Cabinet' } })
  renderWithProviders(<StockCard products={products} canManage />)
  await userEvent.type(await screen.findByLabelText('New location'), 'Cabinet')
  await userEvent.click(screen.getByRole('button', { name: 'Add location' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/stock/locations', { name: 'Cabinet' }))
})

it('shows stock by location for a product and moves it', async () => {
  vi.mocked(api.post).mockRejectedValueOnce(apiError(409, 'Not that much there')).mockResolvedValue({ data: {} })
  renderWithProviders(<StockCard products={products} canManage />)
  await userEvent.selectOptions(await screen.findByLabelText('Product'), '7')
  expect(await screen.findByText('Main location: 6')).toBeInTheDocument()
  expect(screen.getByText('Reception: 4')).toBeInTheDocument()
  await userEvent.selectOptions(screen.getByLabelText('Operation'), 'transfer')
  await userEvent.selectOptions(screen.getByLabelText('From'), '4')
  await userEvent.selectOptions(screen.getByLabelText('To'), 'main')
  await userEvent.type(screen.getByLabelText('Quantity'), '9')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Not that much there')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/stock/transfers',
    { product_id: 7, from_location_id: 4, to_location_id: null, quantity: '9' }))
})

it('receives stock with a price and supplier, and sells with a request id', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  renderWithProviders(<StockCard products={products} canManage />)
  await userEvent.selectOptions(await screen.findByLabelText('Product'), '7')
  await userEvent.selectOptions(screen.getByLabelText('Operation'), 'receipt')
  await userEvent.type(screen.getByLabelText('Quantity'), '5')
  await userEvent.type(screen.getByLabelText('Price per unit'), '120.50')
  await userEvent.type(screen.getByLabelText('Supplier'), 'Wella')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/stock/receipts',
    { product_id: 7, location_id: null, quantity: '5', unit_cost: '120.50', supplier: 'Wella' }))
  await userEvent.selectOptions(screen.getByLabelText('Operation'), 'sale')
  await userEvent.type(screen.getByLabelText('Quantity'), '2')
  await userEvent.selectOptions(screen.getByLabelText('Payment method'), 'card')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/stock/sales', expect.objectContaining({
    product_id: 7, location_id: null, quantity: '2', payment_method: 'card', client_request_id: expect.any(String) })))
})

it('counts a location and voids a sale with a reason', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: [] })
  vi.spyOn(window, 'prompt').mockReturnValue('Returned unopened')
  renderWithProviders(<StockCard products={products} canManage />)
  await userEvent.selectOptions(await screen.findByLabelText('Product'), '7')
  await userEvent.selectOptions(screen.getByLabelText('Operation'), 'count')
  await userEvent.selectOptions(screen.getByLabelText('Location'), '4')
  await userEvent.type(screen.getByLabelText('Counted'), '3')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/stock/counts',
    { location_id: 4, lines: [{ product_id: 7, counted: '3' }] }))
  await userEvent.click(within(screen.getByRole('region', { name: 'Sales' })).getByRole('button', { name: 'Void' }))
  await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/stock/sales/31/void', { reason: 'Returned unopened' }))
})

it('without the right to manage, only reads', async () => {
  renderWithProviders(<StockCard products={products} canManage={false} />)
  expect(await screen.findByText('Reception')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Add location' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Void' })).not.toBeInTheDocument()
})
