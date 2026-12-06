import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'
import PayrollRules from '../pages/PayrollRules'
import PayrollSchemeCard from '../components/PayrollSchemeCard'
import EmployeeSalary from '../pages/EmployeeSalary'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const RULE = {
  id: 4, name: 'Masters 30', currency: 'EUR', created_at: '2026-12-06T10:00:00Z', updated_at: '2026-12-06T10:00:00Z',
  definition: { services: { kind: 'percent', value: '30.00' }, overrides: [{ category: 'Hair', kind: 'percent', value: '40.00' }],
    base_salary: '0.00', minimum: '0.00', attendance: null },
}
const SCHEME = { id: 9, name: 'Base plan', kind: 'normal', rule_id: 4, steps: [], created_at: '2026-12-06T10:00:00Z' }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(routes({
    '/payroll/rules': [RULE], '/payroll/schemes': [SCHEME], '/services/': [{ id: 3, name: 'Cut' }],
  }))
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  vi.mocked(api.put).mockResolvedValue({ data: {} })
})

const renderPage = () => renderWithProviders(<PayrollRules />)

describe('payroll rules page (F1.2)', () => {
  it('creates a rule with a fixed sum for one service, attendance and a minimum', async () => {
    renderPage()
    await userEvent.click(await screen.findByRole('button', { name: 'Add rule' }))
    await userEvent.type(screen.getByLabelText('Name'), 'Juniors')
    await userEvent.selectOptions(screen.getByLabelText('Currency'), 'CZK')
    const form = screen.getByLabelText('Name').closest('form')!
    await userEvent.type(within(form).getAllByLabelText('Value')[0], '25')
    await userEvent.click(screen.getByRole('button', { name: 'Add own value' }))
    await userEvent.selectOptions(within(form).getByLabelText('For'), 'service')
    await userEvent.selectOptions(within(form).getByLabelText('Service'), '3')
    await userEvent.selectOptions(within(form).getAllByLabelText('How to pay')[1], 'fixed')
    await userEvent.type(within(form).getAllByLabelText('Value')[1], '15')
    await userEvent.selectOptions(screen.getByLabelText('Attendance by the schedule'), 'hour')
    await userEvent.type(screen.getByLabelText('Pay per hour or shift'), '120')
    await userEvent.type(screen.getByLabelText('Guaranteed minimum'), '10000')
    await userEvent.click(within(form).getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/payroll/rules', {
      name: 'Juniors', currency: 'CZK',
      definition: { services: { kind: 'percent', value: 25 }, overrides: [{ kind: 'fixed', value: 15, service_id: 3 }],
        base_salary: 0, minimum: 10000, attendance: { kind: 'hour', value: 120 } },
    }))
  })

  it('edits a rule with what it already has', async () => {
    renderPage()
    const row = (await screen.findByText('Masters 30')).closest('li')!
    expect(row).toHaveTextContent('30 %')
    await userEvent.click(within(row).getByRole('button', { name: 'Edit' }))
    const form = screen.getByLabelText('Name').closest('form')!
    expect(within(form).getByLabelText('Category')).toHaveValue('Hair')
    await userEvent.click(within(form).getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/payroll/rules/4', expect.objectContaining({
      definition: expect.objectContaining({ services: { kind: 'percent', value: 30 },
        overrides: [{ kind: 'percent', value: 40, category: 'Hair' }] }) })))
  })

  it('makes a planned scheme with a revenue criterion', async () => {
    renderPage()
    await userEvent.click(await screen.findByRole('button', { name: 'Add scheme' }))
    const form = screen.getByLabelText('Kind').closest('form')!
    await userEvent.type(within(form).getByLabelText('Name'), 'Plan')
    await userEvent.selectOptions(within(form).getByLabelText('Kind'), 'planned')
    await userEvent.type(within(form).getByLabelText('Above'), '50000')
    await userEvent.selectOptions(within(form).getByLabelText('Currency'), 'EUR')
    await userEvent.click(within(form).getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/payroll/schemes', {
      name: 'Plan', kind: 'planned', rule_id: 4,
      steps: [{ rule_id: 4, criterion: { metric: 'revenue', scope: 'employee', above: 50000, currency: 'EUR' } }],
    }))
  })

  it('says why a rule in use cannot be archived', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    vi.mocked(api.delete).mockRejectedValue(apiError(409, 'A scheme uses this rule - change the scheme first'))
    renderPage()
    const row = (await screen.findByText('Masters 30')).closest('li')!
    await userEvent.click(within(row).getByRole('button', { name: 'Archive' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('A scheme uses this rule')
  })
})

describe('employee payroll scheme (F1.2)', () => {
  it('lists the schemes by date and puts the master on one', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/payroll/schemes': [SCHEME],
      '/employees/2/payroll-schemes': [{ id: 1, employee_id: 2, scheme_id: 9, valid_from: '2026-11-01T00:00:00Z', created_at: '2026-11-01T00:00:00Z' }],
    }))
    renderWithProviders(<PayrollSchemeCard employeeId={2} />)
    expect(await screen.findByRole('listitem')).toHaveTextContent('Base plan')
    await userEvent.selectOptions(screen.getByLabelText('Scheme'), '9')
    await userEvent.type(screen.getByLabelText('From'), '2026-12-01')
    await userEvent.click(screen.getByRole('button', { name: 'Put on the scheme' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/employees/2/payroll-schemes', {
      scheme_id: 9, valid_from: new Date('2026-12-01T00:00:00').toISOString() }))
  })

  it('without a scheme says the own percent counts', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/payroll/schemes': [], '/employees/2/payroll-schemes': [] }))
    renderWithProviders(<PayrollSchemeCard employeeId={2} />)
    expect(await screen.findByText("No scheme: the master's own percent and base salary count")).toBeInTheDocument()
  })

  it('shows which rule the calculation took', async () => {
    const calc = {
      id: 5, employee_id: 2, period_start: '2026-12-01T00:00:00Z', period_end: '2026-12-31T00:00:00Z',
      total_visits: 1, completed_visits: 1, cancelled_visits: 0, total_revenue: 100, commission_percentage: 40,
      commission_amount: 40, base_salary: 0, total_salary: 40, adjustments_total: 0, total_with_adjustments: 40,
      paid_amount: 0, payment_status: 'unpaid', is_paid: false, paid_at: null, notes: null, calculated_at: '2026-12-06T10:00:00Z',
      rule_applied: { rule_id: 7, rule_name: 'Top 40', step: 0, metric: '600.00' }, adjustments: [], payments: [],
    }
    vi.mocked(api.get).mockImplementation(routes({
      '/employees/2': { id: 2, employee_user: { full_name: 'Anna' }, base_salary: 0, commission_percentage: 50 },
      '/employees/2/salary/current': calc, '/employees/2/salary/history': [calc],
      '/businesses/me': { id: 1, currency: 'EUR' }, '/payroll/schemes': [], '/employees/2/payroll-schemes': [],
    }))
    renderWithProviders(
      <MemoryRouter initialEntries={['/app/employees/2/salary']}>
        <Routes><Route path="/app/employees/:id/salary" element={<EmployeeSalary />} /></Routes>
      </MemoryRouter>, { router: false })
    expect(await screen.findByText('Rule: Top 40 (criterion 1)')).toBeInTheDocument()
  })
})
