import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'

import api from '../api/client'
import QuestionnaireAnswers from '../components/clients/QuestionnaireAnswers'
import SalaryPaymentModal from '../components/SalaryPaymentModal'
import Finance from '../pages/Finance'
import Subscription from '../pages/Subscription'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

// what a walk through a first salon's day turned up on 24.12

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

it('writes an expense in the currency of the salon, not in euros', async () => {
  const user = userEvent.setup()
  const table = routes({ '/businesses/me': { id: 1, name: 'Salon', currency: 'CZK', timezone: 'Europe/Prague' }, '/expenses/categories': [] })
  vi.mocked(api.get).mockImplementation(((url: string, config) => url.startsWith('/expenses/?')
    ? Promise.resolve({ data: { items: [], page: 1, per_page: 100, total: 0, pages: 0 } }) : table(url, config)) as typeof api.get)
  vi.mocked(api.post).mockResolvedValue({ data: {} } as never)
  renderWithProviders(<Finance />)
  await user.click((await screen.findAllByRole('button', { name: 'Add Expense' }))[0])
  await waitFor(() => expect(screen.getByLabelText('Currency')).toHaveValue('CZK'))
  await user.type(screen.getByLabelText(/^Amount/), '1000')
  fireEvent.submit(screen.getByLabelText('Currency').closest('form')!)
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/expenses/', expect.objectContaining({ currency: 'CZK', amount: 1000 })))
})

it('shows the files a guest attached next to the answers in the visit', async () => {
  vi.mocked(api.get).mockImplementation(routes({
    '/visits/7/questionnaire': { name: 'Health', version: 1, submitted_at: '2026-12-24T10:00:00Z', answers: { a: 'No' },
      fields: [{ key: 'a', type: 'text', label: 'Allergies?', required: true }] },
    '/visits/7/questionnaire/attachments': [{ id: 3, filename: 'scan.pdf', content_type: 'application/pdf', size_bytes: 2048 }],
  }))
  renderWithProviders(<QuestionnaireAnswers visitId={7} serviceId={1} />)
  expect(await screen.findByText('Allergies?')).toBeInTheDocument()
  expect(await screen.findByText(/scan\.pdf/)).toBeInTheDocument()
})

it('pays a salary once for a double click', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': { id: 1, currency: 'CZK' } }))
  vi.mocked(api.post).mockReturnValue(new Promise(() => {}) as never)
  renderWithProviders(<SalaryPaymentModal isOpen onClose={() => {}} employeeId={2} salaryId={5} remainingAmount={12000} />)
  fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '5000' } })
  const form = screen.getByRole('spinbutton').closest('form')!
  fireEvent.submit(form)
  fireEvent.submit(form)
  await waitFor(() => expect(api.post).toHaveBeenCalled())
  expect(api.post).toHaveBeenCalledTimes(1)
})

it('explains in words why a second plan is refused', async () => {
  const user = userEvent.setup()
  const plan = { id: 4, code: 'admin_up_to_3_employees', name: 'Up to 3', price: 62, currency: 'EUR', period_days: 30, is_active: true, is_trial: false }
  vi.mocked(api.get).mockImplementation(routes({ '/subscriptions/plans?active_only=true': [plan], '/subscriptions/me': null, '/subscriptions/history': [],
    '/businesses/me': { id: 1, currency: 'CZK' } }))
  vi.mocked(api.post).mockRejectedValue(apiError(409, 'Manage the existing Stripe subscription before starting another'))
  renderWithProviders(<Subscription />)
  await user.click(await screen.findByRole('button', { name: 'Subscribe' }))
  expect(await screen.findByText(/You already have an active plan/)).toBeInTheDocument()
  expect(screen.queryByText(/Manage the existing Stripe/)).not.toBeInTheDocument()
})
