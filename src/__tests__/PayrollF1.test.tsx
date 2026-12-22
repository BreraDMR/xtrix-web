import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'
import PayrollSettingsCard from '../components/settings/PayrollSettingsCard'
import VisitTipField from '../components/VisitTipField'
import Inventory from '../pages/Inventory'
import EmployeeSalary from '../pages/EmployeeSalary'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const OFF = { materials_mode: 'none', tips_enabled: false, tips_share: 100 }
const ON = { ...OFF, tips_enabled: true }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

describe('payroll settings card (F1.1)', () => {
  it('sends only the setting that changed', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/payroll-settings': OFF }))
    vi.mocked(api.put).mockImplementation(async (_url, body) => ({ data: { ...OFF, ...(body as object) } }))
    renderWithProviders(<PayrollSettingsCard />)
    await userEvent.selectOptions(await screen.findByLabelText('Materials written off on visits'), 'full')
    expect(api.put).toHaveBeenCalledWith('/businesses/me/payroll-settings', { materials_mode: 'full' })
    expect(screen.queryByLabelText("Master's part of a tip, %")).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('switch', { name: 'Tips' }))
    expect(api.put).toHaveBeenLastCalledWith('/businesses/me/payroll-settings', { tips_enabled: true })
  })

  it('saves the tips share and refuses one over 100', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/payroll-settings': ON }))
    vi.mocked(api.put).mockImplementation(async (_url, body) => ({ data: { ...ON, ...(body as object) } }))
    renderWithProviders(<PayrollSettingsCard />)
    const share = await screen.findByLabelText("Master's part of a tip, %")
    await userEvent.clear(share)
    await userEvent.type(share, '120')
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    await userEvent.clear(share)
    await userEvent.type(share, '40')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(api.put).toHaveBeenCalledWith('/businesses/me/payroll-settings', { tips_share: 40 })
  })
})

describe('visit tip field (F1.1)', () => {
  it('is not there while the salon has tips off', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/payroll-settings': OFF }))
    const { container } = renderWithProviders(<VisitTipField visitId={7} />)
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/payroll-settings'))
    expect(container).toBeEmptyDOMElement()
    expect(api.get).not.toHaveBeenCalledWith('/visits/7/tip')
  })

  it('is not there for a user who may not see the money', async () => {
    vi.mocked(api.get).mockImplementation((url: string) => url === '/visits/7/tip'
      ? Promise.reject(apiError(403, 'Not allowed'))
      : routes({ '/businesses/me/payroll-settings': ON })(url))
    const { container } = renderWithProviders(<VisitTipField visitId={7} />)
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/visits/7/tip'))
    expect(container).toBeEmptyDOMElement()
  })

  it('records a tip and removes it', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/businesses/me/payroll-settings': ON,
      '/visits/7/tip': { visit_id: 7, amount: null, currency: 'CZK' },
    }))
    vi.mocked(api.put).mockImplementation(async (_url, body) => ({
      data: { visit_id: 7, currency: 'CZK', amount: (body as { amount: number | null }).amount } }))
    renderWithProviders(<VisitTipField visitId={7} />)
    await userEvent.click(await screen.findByRole('checkbox', { name: 'There was a tip' }))
    await userEvent.type(screen.getByLabelText('Tip amount'), '15')
    await userEvent.click(screen.getByRole('button', { name: 'Save tip' }))
    expect(api.put).toHaveBeenCalledWith('/visits/7/tip', { amount: 15 })
    expect(await screen.findByText('Tip saved')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('checkbox', { name: 'There was a tip' }))
    await userEvent.click(screen.getByRole('button', { name: 'Save tip' }))
    expect(api.put).toHaveBeenLastCalledWith('/visits/7/tip', { amount: null })
  })
})

describe('product currency (F1.1)', () => {
  it('shows a price in the product currency and sends the chosen one', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/products/?': [{ id: 3, name: 'Gel', unit: 'pcs', quantity: 10, min_quantity: 1, price_per_unit: 50, currency: 'CZK' }],
      '/businesses/me': { id: 1, currency: 'EUR' },
    }))
    vi.mocked(api.post).mockResolvedValue({ data: { id: 4 } })
    renderWithProviders(<Inventory />)
    expect((await screen.findAllByText(/Kč/)).length).toBeGreaterThan(0)
    await userEvent.click(screen.getByRole('button', { name: /add product/i }))
    const form = document.querySelector('form')!
    await userEvent.type(within(form).getAllByRole('textbox')[0], 'Foil')
    await userEvent.selectOptions(within(form).getByLabelText('Price currency'), 'USD')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/products/', expect.objectContaining({ name: 'Foil', currency: 'USD' })))
  })
})

describe('salary calculation marks (F1.1)', () => {
  const calc = {
    id: 5, employee_id: 2, period_start: '2026-12-01T00:00:00Z', period_end: '2026-12-31T00:00:00Z',
    total_visits: 3, completed_visits: 3, cancelled_visits: 0, total_revenue: 300, commission_percentage: 50,
    commission_amount: 150, base_salary: 0, total_salary: 150, adjustments_total: 10, total_with_adjustments: 160,
    paid_amount: 0, payment_status: 'unpaid', is_paid: false, paid_at: null, notes: null,
    calculated_at: '2026-12-06T10:00:00Z',
    warnings: { payment_missing: [11, 12], payment_review: [], materials_currency: [13] },
    adjustments: [
      { id: 1, type: 'tips', amount: 20, description: 'Tips on the visits', created_at: '2026-12-06T10:00:00Z' },
      { id: 2, type: 'materials', amount: -10, description: 'Materials written off on the visits', created_at: '2026-12-06T10:00:00Z' },
      { id: 3, type: 'bonus', amount: 0, description: 'Hand-made', created_at: '2026-12-06T10:00:00Z' },
    ],
    payments: [],
  }

  const renderPage = () => renderWithProviders(
    <MemoryRouter initialEntries={['/app/employees/2/salary']}>
      <Routes><Route path="/app/employees/:id/salary" element={<EmployeeSalary />} /></Routes>
    </MemoryRouter>, { router: false })

  beforeEach(() => {
    vi.mocked(api.get).mockImplementation(routes({
      '/employees/2': { id: 2, employee_user: { full_name: 'Anna' }, base_salary: 0, commission_percentage: 50 },
      '/employees/2/salary/current': calc,
      '/employees/2/salary/history': [calc],
      '/businesses/me': { id: 1, currency: 'EUR' },
    }))
  })

  it('says which visits have no payment entered and which materials were left out', async () => {
    renderPage()
    const marks = await screen.findByRole('status')
    expect(marks).toHaveTextContent('Attention: payment data not entered, counted at the price after discounts: #11, #12')
    expect(marks).toHaveTextContent('Materials priced in another currency were not deducted: #13')
    expect(marks).not.toHaveTextContent('The payment needs checking')
  })

  it('goes back to the employees instead of showing Cancel next to Edit', async () => {
    renderPage()
    expect(await screen.findByRole('button', { name: 'Edit Salary' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Employees' })).toBeInTheDocument()
  })

  it('names the automatic lines and does not offer to delete them', async () => {
    renderPage()
    await userEvent.click(await screen.findByRole('tab', { name: /adjustments/i }))
    expect(await screen.findByText('Tips')).toBeInTheDocument()
    expect(screen.getByText('Materials')).toBeInTheDocument()
    expect(screen.queryByText('Tips on the visits')).not.toBeInTheDocument()
    expect(screen.getByText('Hand-made')).toBeInTheDocument()
    expect(screen.getAllByRole('button').filter((button) => button.querySelector('svg') && !button.textContent?.trim())).toHaveLength(1)
  })
})
