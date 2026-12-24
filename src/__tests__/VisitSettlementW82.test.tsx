import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import VisitSettlement from '../components/VisitSettlement'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

type Settlement = Schema<'VisitSettlementOut'>
type Entry = Schema<'VisitSettlementEntryOut'>

const empty: Settlement = {
  visit_id: 5, currency: 'CZK', gross_quote: '1000.00', loyalty_discount: '0.00', price_after_loyalty: '1000.00',
  charges: '0.00', gift_money_coverage: '0.00', gift_units_coverage: 0, gift_package_coverage: '0.00',
  provider_received: '0.00', provider_refunded: '0.00', provider_net: '0.00', manual_received: '0.00', manual_refunded: '0.00',
  manual_payment_recorded: false, has_pending_checkout: false, outstanding: '1000.00', overpayment: '0.00',
  outstanding_reason: null, requires_review: false, reasons: [], prior_currency_settlements: [], message: null,
}
let settlement: Settlement
let entries: Entry[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  settlement = { ...empty, manual_received: '600.00', outstanding: '400.00' }
  entries = []
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/visits/5/settlement') return { data: settlement }
    if (url === '/visits/5/settlement-entries') return { data: entries }
    throw new Error(`unexpected ${url}`)
  })
})

it('stays hidden for a visit without money that is not completed', async () => {
  settlement = empty
  const { container } = renderWithProviders(<VisitSettlement visitId={5} completed={false} />)
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/visits/5/settlement'))
  expect(container).toBeEmptyDOMElement()
})

it('stays hidden without access to the money of the visit', async () => {
  vi.mocked(api.get).mockRejectedValue({ isAxiosError: true, response: { status: 403, data: {} } })
  const { container } = renderWithProviders(<VisitSettlement visitId={5} completed />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})

it('shows what is paid and records the rest with an exact amount', async () => {
  const saved: Entry = { id: 9, visit_id: 5, kind: 'manual_receipt', amount: '400.00', currency: 'CZK',
    reason: 'Cash at the desk', reference: 'R-12', actor_user_id: 2, created_at: '2026-12-23T10:00:00Z' }
  vi.mocked(api.post).mockImplementation(async () => {
    settlement = { ...settlement, manual_received: '1000.00', outstanding: '0.00' }
    entries = [saved]
    return { data: { entry: saved, replayed: false } }
  })
  renderWithProviders(<VisitSettlement visitId={5} completed />)

  expect(await screen.findByText('1000.00 Kč')).toBeInTheDocument()
  expect(screen.getByText('Received at the salon')).toBeInTheDocument()
  expect(screen.getByText('600.00 Kč')).toBeInTheDocument()
  expect(screen.getByText('Still to pay')).toBeInTheDocument()
  expect(screen.getByText('400.00 Kč')).toBeInTheDocument()

  await userEvent.click(screen.getByRole('button', { name: 'Record a payment' }))
  expect(screen.getByLabelText('What happened')).toHaveValue('manual_receipt')
  // what is still owed comes in by itself
  expect(screen.getByLabelText('Amount, CZK')).toHaveValue('400.00')
  const save = screen.getByRole('button', { name: 'Record' })
  expect(save).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Reason'), 'Cash at the desk')
  await userEvent.type(screen.getByLabelText('Document number (optional)'), 'R-12')
  await userEvent.click(save)

  const [url, body] = vi.mocked(api.post).mock.calls[0] as [string, Record<string, unknown>]
  expect(url).toBe('/visits/5/settlement-entries')
  expect(body).toMatchObject({ kind: 'manual_receipt', amount: '400.00', currency: 'CZK', reason: 'Cash at the desk', reference: 'R-12' })
  expect(body.idempotency_key).toMatch(/^[A-Za-z0-9_-]{8,80}$/)
  expect(await screen.findByText('Paid in full')).toBeInTheDocument()
  expect(screen.getByText(/Cash at the desk · R-12/)).toBeInTheDocument()
  expect(screen.queryByLabelText('Reason')).not.toBeInTheDocument()
})

it('offers the overpayment as a refund and leaves the document number out when empty', async () => {
  settlement = { ...empty, manual_received: '1200.00', outstanding: '0.00', overpayment: '200.00' }
  vi.mocked(api.post).mockResolvedValue({ data: { replayed: false, entry: { id: 1, visit_id: 5, kind: 'manual_refund', amount: '200.00',
    currency: 'CZK', reason: 'Overpaid', reference: null, actor_user_id: 2, created_at: '2026-12-23T10:00:00Z' } } })
  renderWithProviders(<VisitSettlement visitId={5} completed />)

  expect(await screen.findByText('Overpaid')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Record a payment' }))
  await userEvent.selectOptions(screen.getByLabelText('What happened'), 'manual_refund')
  expect(screen.getByLabelText('Amount, CZK')).toHaveValue('200.00')
  await userEvent.type(screen.getByLabelText('Reason'), 'Returned in cash')
  await userEvent.click(screen.getByRole('button', { name: 'Record' }))
  const body = vi.mocked(api.post).mock.calls[0][1] as Record<string, unknown>
  expect(body).toMatchObject({ kind: 'manual_refund', amount: '200.00' })
  expect(body).not.toHaveProperty('reference')
})

it('keeps a wrong amount out and shows the api refusal', async () => {
  vi.mocked(api.post).mockRejectedValue({ isAxiosError: true, response: { status: 409, data: { error: {
    message: 'The amount must be in the currency of the visit price.', status_code: 409, detail: { code: 'visit_settlement_currency_mismatch' } } } } })
  renderWithProviders(<VisitSettlement visitId={5} completed />)

  await userEvent.click(await screen.findByRole('button', { name: 'Record a payment' }))
  await userEvent.selectOptions(screen.getByLabelText('What happened'), 'charge')
  const amount = screen.getByLabelText('Amount, CZK')
  expect(amount).toHaveValue('')
  await userEvent.type(screen.getByLabelText('Reason'), 'Extra product')
  await userEvent.type(amount, '0')
  expect(screen.getByRole('button', { name: 'Record' })).toBeDisabled()
  await userEvent.clear(amount)
  await userEvent.type(amount, '150,5')
  await userEvent.click(screen.getByRole('button', { name: 'Record' }))
  expect((vi.mocked(api.post).mock.calls[0][1] as Record<string, unknown>).amount).toBe('150.5')
  expect(await screen.findByRole('alert')).toHaveTextContent('The amount must be in the currency of the visit price.')
  expect(screen.getByLabelText('Reason')).toHaveValue('Extra product')
})

it('explains an unknown balance and does not record without a visit currency', async () => {
  settlement = { ...empty, currency: null, outstanding: null, outstanding_reason: 'currency_unknown', manual_payment_recorded: true,
    message: 'The balance can not be confirmed yet.' }
  renderWithProviders(<VisitSettlement visitId={5} completed />)

  expect(await screen.findByText('The balance can not be confirmed yet.')).toBeInTheDocument()
  expect(screen.getByText('Marked as paid, without an amount')).toBeInTheDocument()
  expect(screen.queryByText('Still to pay')).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Record a payment' })).not.toBeInTheDocument()
})
