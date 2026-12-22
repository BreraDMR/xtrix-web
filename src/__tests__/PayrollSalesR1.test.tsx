import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'
import PayrollSettingsCard from '../components/settings/PayrollSettingsCard'
import StockCard from '../components/inventory/StockCard'
import EmployeeSalary from '../pages/EmployeeSalary'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const SETTINGS = { materials_mode: 'none', tips_enabled: false, tips_share: 100, sales_share: 0 }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

describe('the master part of product sales (R1)', () => {
  it('saves the salon share of sales, 0 by default, and refuses one over 100', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/payroll-settings': SETTINGS }))
    vi.mocked(api.put).mockImplementation(async (_url, body) => ({ data: { ...SETTINGS, ...(body as object) } }))
    renderWithProviders(<PayrollSettingsCard />)
    const share = await screen.findByLabelText("Master's part of product sales, %")
    expect(share).toHaveValue(0)
    const save = screen.getByRole('button', { name: 'Save sales share' })
    await userEvent.clear(share)
    await userEvent.type(share, '120')
    expect(save).toBeDisabled()
    await userEvent.clear(share)
    await userEvent.type(share, '10')
    await userEvent.click(save)
    expect(api.put).toHaveBeenCalledWith('/businesses/me/payroll-settings', { sales_share: 10 })
  })

  it('lets the owner credit a sale to a master', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/stock/locations': [], '/stock/movements': [], '/stock/sales': [],
      '/stock/products/7': { product_id: 7, total: '10', levels: [{ location_id: null, quantity: '10' }] },
      '/employees/': [{ id: 3, employee_user_id: 12, employee_user: { id: 12, full_name: 'Anna' } }],
    }))
    vi.mocked(api.post).mockResolvedValue({ data: {} })
    const products = [{ id: 7, business_id: 1, name: 'Hair oil', unit: 'pcs', quantity: 10, min_quantity: 0,
      price_per_unit: 250, is_active: true }] as never
    renderWithProviders(<StockCard products={products} canManage />)
    await userEvent.selectOptions(await screen.findByLabelText('Product'), '7')
    await userEvent.selectOptions(screen.getByLabelText('Operation'), 'sale')
    await userEvent.type(screen.getByLabelText('Quantity'), '1')
    await userEvent.selectOptions(await screen.findByLabelText('Counts for the master'), '12')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/stock/sales', expect.objectContaining({
      product_id: 7, quantity: '1', specialist_id: 12 })))
  })

  it('names the sales line, keeps it from deletion and flags sales in another currency', async () => {
    const calc = {
      id: 5, employee_id: 2, period_start: '2026-12-01T00:00:00Z', period_end: '2026-12-31T00:00:00Z',
      total_visits: 0, completed_visits: 0, cancelled_visits: 0, total_revenue: 0, commission_percentage: 50,
      commission_amount: 0, base_salary: 0, total_salary: 0, adjustments_total: 25, total_with_adjustments: 25,
      paid_amount: 0, payment_status: 'unpaid', is_paid: false, paid_at: null, notes: null,
      calculated_at: '2026-12-06T10:00:00Z',
      warnings: { payment_missing: [], payment_review: [], materials_currency: [], sales_currency: [41] },
      adjustments: [{ id: 1, type: 'product_sales', amount: 25, description: 'Product sales', created_at: '2026-12-06T10:00:00Z' }],
      payments: [],
    }
    vi.mocked(api.get).mockImplementation(routes({
      '/employees/2': { id: 2, employee_user: { full_name: 'Anna' }, base_salary: 0, commission_percentage: 50 },
      '/employees/2/salary/current': calc,
      '/employees/2/salary/history': [calc],
      '/businesses/me': { id: 1, currency: 'EUR' },
    }))
    renderWithProviders(
      <MemoryRouter initialEntries={['/app/employees/2/salary']}>
        <Routes><Route path="/app/employees/:id/salary" element={<EmployeeSalary />} /></Routes>
      </MemoryRouter>, { router: false })
    expect(await screen.findByRole('status')).toHaveTextContent('Product sales in another currency were not counted: #41')
    await userEvent.click(screen.getByRole('tab', { name: /adjustments/i }))
    expect(await screen.findByText('Product sales')).toBeInTheDocument()
    expect(screen.getAllByRole('button').filter((button) => button.querySelector('svg') && !button.textContent?.trim())).toHaveLength(0)
  })
})
