import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import PendingPaymentActions from '../components/PendingPaymentActions'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const pending = { id: 31, amount: 5000, payment_date: '2026-12-20T12:00:00Z', payment_method: 'transfer' as const,
  status: 'pending' as const, notes: 'After the 25th' }
const base = '/employees/4/salary/12/payments/31'

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner' })
  vi.mocked(api.put).mockResolvedValue({ data: { ...pending, status: 'completed' } })
  vi.mocked(api.delete).mockResolvedValue({ data: { message: 'deleted' } })
})

it('reverses a completed payout with a reason (XT-1159)', async () => {
  const onChanged = vi.fn()
  vi.mocked(api.post).mockResolvedValue({ data: { ...pending, status: 'reversed' } })
  renderWithProviders(
    <PendingPaymentActions employeeId={4} salaryId={12} payment={{ ...pending, status: 'completed' }} onChanged={onChanged} />)
  expect(screen.queryByRole('button', { name: 'Mark as paid' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Reverse payment' }))
  const confirm = screen.getByRole('button', { name: 'Confirm reversal' })
  expect(confirm).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Reason for the reversal'), 'Paid the wrong amount')
  await userEvent.click(confirm)
  expect(api.post).toHaveBeenCalledWith(`${base}/reverse`, { reason: 'Paid the wrong amount' })
  expect(onChanged).toHaveBeenCalled()
})

it('has no actions for a payout that is already reversed', () => {
  const { container } = renderWithProviders(
    <PendingPaymentActions employeeId={4} salaryId={12} payment={{ ...pending, status: 'reversed' }} onChanged={vi.fn()} />)
  expect(container).toBeEmptyDOMElement()
})

it('marks a pending payout as paid', async () => {
  const onChanged = vi.fn()
  renderWithProviders(<PendingPaymentActions employeeId={4} salaryId={12} payment={pending} onChanged={onChanged} />)
  await userEvent.click(screen.getByRole('button', { name: 'Mark as paid' }))
  expect(api.put).toHaveBeenCalledWith(base, { status: 'completed' })
  expect(onChanged).toHaveBeenCalled()
})

it('changes the amount, date, method and note of a pending payout', async () => {
  const onChanged = vi.fn()
  renderWithProviders(<PendingPaymentActions employeeId={4} salaryId={12} payment={pending} onChanged={onChanged} />)
  await userEvent.click(screen.getByRole('button', { name: 'Edit' }))
  const amount = screen.getByLabelText('Amount')
  expect(amount).toHaveValue('5000')
  expect(screen.getByLabelText('Payment Date')).toHaveValue('2026-12-20')
  await userEvent.clear(amount)
  await userEvent.type(amount, '4500,5')
  await userEvent.selectOptions(screen.getByLabelText('Payment Method'), 'cash')
  await userEvent.clear(screen.getByLabelText('Notes'))
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(api.put).toHaveBeenCalledWith(base, expect.objectContaining({
    amount: '4500.5', payment_method: 'cash', notes: null, payment_date: expect.stringMatching(/^2026-12-20T/) }))
  expect(onChanged).toHaveBeenCalled()
  expect(screen.queryByLabelText('Amount')).not.toBeInTheDocument()
})

it('refuses a zero amount before asking the api', async () => {
  renderWithProviders(<PendingPaymentActions employeeId={4} salaryId={12} payment={pending} onChanged={vi.fn()} />)
  await userEvent.click(screen.getByRole('button', { name: 'Edit' }))
  await userEvent.clear(screen.getByLabelText('Amount'))
  await userEvent.type(screen.getByLabelText('Amount'), '0')
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
})

it('deletes a pending payout only after confirmation', async () => {
  const onChanged = vi.fn()
  const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
  renderWithProviders(<PendingPaymentActions employeeId={4} salaryId={12} payment={pending} onChanged={onChanged} />)
  await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
  expect(api.delete).not.toHaveBeenCalled()
  await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
  expect(api.delete).toHaveBeenCalledWith(base)
  expect(onChanged).toHaveBeenCalled()
  confirm.mockRestore()
})

it('shows the api refusal', async () => {
  vi.mocked(api.put).mockRejectedValue({ isAxiosError: true, response: { status: 409, data: { error: {
    message: 'The payout would be more than what is left to pay.', status_code: 409 } } } })
  const onChanged = vi.fn()
  renderWithProviders(<PendingPaymentActions employeeId={4} salaryId={12} payment={pending} onChanged={onChanged} />)
  await userEvent.click(screen.getByRole('button', { name: 'Mark as paid' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('The payout would be more than what is left to pay.')
  expect(onChanged).not.toHaveBeenCalled()
})

it('puts the actions on the pending payout of the salary page, not on the done one', async () => {
  const { MemoryRouter, Route, Routes } = await import('react-router-dom')
  const { default: EmployeeSalary } = await import('../pages/EmployeeSalary')
  const { routes } = await import('../test/render')
  const calc = {
    id: 12, employee_id: 4, period_start: '2026-12-01T00:00:00Z', period_end: '2026-12-31T00:00:00Z',
    total_visits: 0, completed_visits: 0, cancelled_visits: 0, total_revenue: 0, commission_percentage: 0,
    commission_amount: 0, base_salary: 9000, total_salary: 9000, adjustments_total: 0, total_with_adjustments: 9000,
    paid_amount: 3000, payment_status: 'partial', is_paid: false, paid_at: null, notes: null,
    calculated_at: '2026-12-06T10:00:00Z', adjustments: [],
    payments: [
      { ...pending, created_at: '2026-12-20T12:00:00Z' },
      { ...pending, id: 30, amount: 3000, status: 'completed', notes: 'Advance', created_at: '2026-12-10T12:00:00Z' },
    ],
  }
  vi.mocked(api.get).mockImplementation(routes({
    '/employees/4': { id: 4, employee_user: { full_name: 'Anna' }, base_salary: 9000, commission_percentage: 0 },
    '/employees/4/salary/current': calc,
    '/employees/4/salary/history': [calc],
    '/businesses/me': { id: 1, currency: 'EUR' },
  }))
  renderWithProviders(
    <MemoryRouter initialEntries={['/app/employees/4/salary']}>
      <Routes><Route path="/app/employees/:id/salary" element={<EmployeeSalary />} /></Routes>
    </MemoryRouter>, { router: false })
  await userEvent.click(await screen.findByRole('tab', { name: /payments/i }))
  expect(await screen.findByText('Advance')).toBeInTheDocument()
  expect(screen.getAllByRole('button', { name: 'Mark as paid' })).toHaveLength(1)
  await userEvent.click(screen.getByRole('button', { name: 'Mark as paid' }))
  expect(api.put).toHaveBeenCalledWith(base, { status: 'completed' })
})
