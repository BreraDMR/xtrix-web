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

it('has no actions for a payout that is already done', () => {
  const { container } = renderWithProviders(
    <PendingPaymentActions employeeId={4} salaryId={12} payment={{ ...pending, status: 'completed' }} onChanged={vi.fn()} />)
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
