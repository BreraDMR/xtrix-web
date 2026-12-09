import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'
import SalaryStatement from '../components/SalaryStatement'
import SalaryAdjustmentModal from '../components/SalaryAdjustmentModal'
import AdjustmentTemplatesCard from '../components/AdjustmentTemplatesCard'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const SALARY = { id: 5, employee_id: 2, period_start: '2026-12-01T00:00:00Z', period_end: '2026-12-31T00:00:00Z', currency: 'EUR' }
const LINES = [{ id: 1, visit_id: 11, visit_item_id: null, service_id: 3, service_name: 'Cut', visit_date: '2026-12-02T10:00:00Z',
  currency: 'EUR', price: 100, base: 100, kind: 'percent', value: 50, amount: 50, marks: ['payment_missing'] }]

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  vi.mocked(api.post).mockResolvedValue({ data: {} })
})

describe('salary statement (F2-F4)', () => {
  it('lists the lines with their marks and accrues a draft', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/employees/2/salary/5/lines': LINES }))
    const changed = vi.fn()
    renderWithProviders(<SalaryStatement salary={{ ...SALARY, status: 'draft' }} manager onChanged={changed} />)
    const row = (await screen.findByText('Cut')).closest('tr')!
    expect(row).toHaveTextContent('payment not entered')
    expect(row).toHaveTextContent('50 %')
    expect(row).toHaveTextContent('50.00 EUR')
    expect(screen.getByText('Draft')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Save and accrue' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/employees/2/salary/5/accrue'))
    await waitFor(() => expect(changed).toHaveBeenCalled())
  })

  it('shows what changed after the accrual and recounts on purpose', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/employees/2/salary/5/lines': LINES,
      '/employees/2/salary/5/discrepancies': { changed: true, accrued_total: 50, total_now: 70,
        visits: [{ visit_id: 12, change: 'added', accrued: 0, now: 20 }] },
    }))
    renderWithProviders(<SalaryStatement salary={{ ...SALARY, status: 'accrued', accrued_at: '2026-12-06T10:00:00Z' }} manager />)
    expect(screen.queryByRole('button', { name: 'Save and accrue' })).not.toBeInTheDocument()
    await userEvent.click(await screen.findByRole('button', { name: 'Check for changes' }))
    const found = await screen.findByRole('status')
    expect(found).toHaveTextContent('50.00 → 70.00')
    expect(found).toHaveTextContent('#12: added (0.00 → 20.00)')
    await userEvent.click(within(found).getByRole('button', { name: 'Recount' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/employees/2/salary/calculate', {
      period_start: SALARY.period_start, period_end: SALARY.period_end, currency: 'EUR', recount_accrued: true }))
  })

  it('gives the master the lines and the PDF but not the manager buttons', async () => {
    vi.mocked(api.get).mockImplementation(((url: string) => url.endsWith('/pdf')
      ? Promise.resolve({ data: new Blob(['%PDF']) })
      : routes({ '/employees/2/salary/5/lines': LINES })(url)) as typeof api.get)
    const createObjectURL = vi.fn(() => 'blob:x')
    Object.assign(URL, { createObjectURL, revokeObjectURL: vi.fn() })
    renderWithProviders(<SalaryStatement salary={{ ...SALARY, status: 'accrued' }} manager={false} />)
    expect(await screen.findByText('Cut')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Check for changes' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Download PDF' }))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/employees/2/salary/5/pdf', { responseType: 'blob' }))
    expect(createObjectURL).toHaveBeenCalled()
  })
})

describe('adjustment templates (F3b)', () => {
  it('fill the adjustment form', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/payroll/adjustment-templates': [{ id: 1, name: 'Late arrival', type: 'penalty', amount: 15, currency: null, created_at: '' }],
    }))
    renderWithProviders(<SalaryAdjustmentModal isOpen onClose={() => {}} employeeId={2} salaryId={5} />)
    await userEvent.selectOptions(await screen.findByLabelText('Template'), '1')
    await userEvent.click(screen.getByRole('button', { name: /add|save/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/employees/2/salary/5/adjustments',
      { type: 'penalty', amount: -15, description: 'Late arrival' }))
  })

  it('are made on the rules page', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/payroll/adjustment-templates': [] }))
    renderWithProviders(<AdjustmentTemplatesCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Add template' }))
    await userEvent.type(screen.getByLabelText('Name'), 'Plan met')
    await userEvent.type(screen.getByLabelText('Amount'), '500')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/payroll/adjustment-templates',
      { name: 'Plan met', type: 'bonus', amount: 500, currency: null }))
  })
})
