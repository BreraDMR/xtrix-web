import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import VisitPriceCorrection from '../components/VisitPriceCorrection'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

type Quote = Schema<'VisitPriceQuoteOut'>
type Correction = Schema<'VisitPriceCorrectionOut'>

const fingerprint = `vprice1_${'a'.repeat(64)}`
let quote: Quote
let corrections: Correction[]

const saved: Correction = {
  id: 7, visit_id: 5, created_at: '2026-12-23T10:00:00Z', old_currency: 'CZK', old_total: '1000.00',
  new_currency: 'CZK', new_total: '1500.00', prior_payment_action: 'retained', reason: 'Longer hair',
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  quote = {
    visit_id: 5, currency: 'CZK', total: '1000.00', expected_quote: fingerprint,
    items: [{ item_id: 11, position: 0, service_id: 3, specialist_id: 2, price: '1000.00' }],
  }
  corrections = []
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/visits/5/price-corrections') return { data: corrections }
    if (url === '/visits/5/price') return { data: quote }
    throw new Error(`unexpected ${url}`)
  })
})

const serviceName = (id: number | null | undefined) => (id === 3 ? 'Haircut' : id === 4 ? 'Colouring' : undefined)

it('stays hidden for a visit that needs no correction', async () => {
  const { container } = renderWithProviders(<VisitPriceCorrection visitId={5} needed={false} serviceName={serviceName} onCorrected={vi.fn()} />)
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/visits/5/price-corrections'))
  expect(container).toBeEmptyDOMElement()
})

it('stays hidden without access to the money of the visit', async () => {
  vi.mocked(api.get).mockRejectedValue({ isAxiosError: true, response: { status: 403, data: {} } })
  const { container } = renderWithProviders(<VisitPriceCorrection visitId={5} needed serviceName={serviceName} onCorrected={vi.fn()} />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})

it('corrects the price of a paid visit with a reason and what happens to the old payment', async () => {
  const onCorrected = vi.fn()
  vi.mocked(api.post).mockImplementation(async (_url, body) => {
    corrections = [saved]
    const next = { ...quote, total: '1500.00', items: [{ ...quote.items[0], price: '1500.00' }] }
    return { data: { correction: saved, quote: next, replayed: false }, body }
  })
  renderWithProviders(<VisitPriceCorrection visitId={5} needed proposedTotal={1500} serviceName={serviceName} onCorrected={onCorrected} />)

  expect(await screen.findByText(/already has payments or bonuses/)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Correct the price' }))
  // the price the user typed in the form comes over
  const price = await screen.findByLabelText('Haircut: new price')
  expect(price).toHaveValue('1500')
  const save = screen.getByRole('button', { name: 'Save the correction' })
  expect(save).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Reason'), 'Longer hair')
  await userEvent.click(screen.getByLabelText(/Refund it to the client/))
  await userEvent.click(save)

  expect(api.post).toHaveBeenCalledTimes(1)
  const [url, body] = vi.mocked(api.post).mock.calls[0] as [string, Record<string, unknown>]
  expect(url).toBe('/visits/5/price-corrections')
  expect(body).toMatchObject({
    currency: 'CZK', expected_quote: fingerprint, items: [{ item_id: 11, price: '1500' }],
    reason: 'Longer hair', prior_payment_action: 'refund_due',
  })
  expect(body.idempotency_key).toMatch(/^[A-Za-z0-9_-]{8,80}$/)
  expect(body).not.toHaveProperty('legacy_price')
  await waitFor(() => expect(onCorrected).toHaveBeenCalledWith(expect.objectContaining({ total: '1500.00' })))
  expect(await screen.findByText(/1000\.00 Kč → 1500\.00 Kč/)).toBeInTheDocument()
  expect(screen.getByText(/Longer hair/)).toBeInTheDocument()
  expect(screen.queryByLabelText('Reason')).not.toBeInTheDocument()
})

it('prices every item of a chain and keeps a typo out', async () => {
  quote = {
    ...quote, total: '1800.00',
    items: [
      { item_id: 11, position: 0, service_id: 3, specialist_id: 2, price: '1000.00' },
      { item_id: 12, position: 1, service_id: 4, specialist_id: 2, price: '800.00' },
    ],
  }
  vi.mocked(api.post).mockResolvedValue({ data: { correction: saved, quote, replayed: false } })
  renderWithProviders(<VisitPriceCorrection visitId={5} needed proposedTotal={2000} serviceName={serviceName} onCorrected={vi.fn()} />)

  await userEvent.click(await screen.findByRole('button', { name: 'Correct the price' }))
  // several items: each starts from its stored price, the form total can't be split
  const first = await screen.findByLabelText('Haircut: new price')
  const second = screen.getByLabelText('Colouring: new price')
  expect(first).toHaveValue('1000.00')
  await userEvent.clear(second)
  await userEvent.type(second, '9,999')
  await userEvent.type(screen.getByLabelText('Reason'), 'Extra toner')
  expect(screen.getByText('Up to two decimals, for example 450.50.')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Save the correction' })).toBeDisabled()
  await userEvent.clear(second)
  await userEvent.type(second, '950,5')
  await userEvent.click(screen.getByRole('button', { name: 'Save the correction' }))
  const body = vi.mocked(api.post).mock.calls[0][1] as Record<string, unknown>
  expect(body.items).toEqual([{ item_id: 11, price: '1000.00' }, { item_id: 12, price: '950.5' }])
  expect(body.prior_payment_action).toBe('retained')
})

it('uses one price for a visit stored without items', async () => {
  quote = { ...quote, items: [] }
  vi.mocked(api.post).mockResolvedValue({ data: { correction: saved, quote, replayed: false } })
  renderWithProviders(<VisitPriceCorrection visitId={5} needed proposedTotal={1200} serviceName={serviceName} onCorrected={vi.fn()} />)

  await userEvent.click(await screen.findByRole('button', { name: 'Correct the price' }))
  expect(await screen.findByLabelText('New price')).toHaveValue('1200')
  await userEvent.type(screen.getByLabelText('Reason'), 'Discount agreed')
  await userEvent.click(screen.getByRole('button', { name: 'Save the correction' }))
  const body = vi.mocked(api.post).mock.calls[0][1] as Record<string, unknown>
  expect(body.legacy_price).toBe('1200')
  expect(body).not.toHaveProperty('items')
})

it('shows the api refusal and keeps the form', async () => {
  vi.mocked(api.post).mockRejectedValue({ isAxiosError: true, response: { status: 409, data: {
    error: { message: 'A payment for this visit is still in progress.', status_code: 409, detail: { code: 'visit_price_payment_pending' } } } } })
  renderWithProviders(<VisitPriceCorrection visitId={5} needed serviceName={serviceName} onCorrected={vi.fn()} />)

  await userEvent.click(await screen.findByRole('button', { name: 'Correct the price' }))
  await userEvent.type(await screen.findByLabelText('Reason'), 'Wrong price')
  await userEvent.click(screen.getByRole('button', { name: 'Save the correction' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('A payment for this visit is still in progress.')
  expect(screen.getByLabelText('Reason')).toHaveValue('Wrong price')
})

it('lists earlier corrections and allows another one', async () => {
  corrections = [saved]
  renderWithProviders(<VisitPriceCorrection visitId={5} needed={false} serviceName={serviceName} onCorrected={vi.fn()} />)

  expect(await screen.findByText(/1000\.00 Kč → 1500\.00 Kč/)).toBeInTheDocument()
  expect(screen.getByText(/payment kept/)).toBeInTheDocument()
  expect(screen.queryByText(/already has payments or bonuses/)).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Correct the price' })).toBeInTheDocument()
})
