import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import type { VisitOut } from '../api/types'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// W81: a paid visit refuses a new price in the form; the correction is offered right there
const jana = { id: 3, full_name: 'Jana Nováková' }
const massage = { id: 5, name: 'Massage', duration_minutes: 60, price: 900, is_active: true, specialist_id: 7 }
const paid: VisitOut = {
  id: 21, client_id: 3, specialist_id: 7, late_cancel: false, service_id: 5, service_name: 'Massage',
  date_start: '2030-05-06T08:00:00Z', date_end: '2030-05-06T09:00:00Z',
  created_at: '2030-05-01T08:00:00Z', status: 'completed', note: 'Before', price: 900, payment_method: 'card',
}
const fingerprint = `vprice1_${'b'.repeat(64)}`
const quote = { visit_id: 21, currency: 'EUR', total: '900.00', expected_quote: fingerprint,
  items: [{ item_id: 101, position: 1, service_id: 5, specialist_id: 7, price: '900.00' }] }
const refused = { isAxiosError: true, response: { status: 409, data: { error: {
  message: 'This visit has recorded payments or bonuses. A separate settlement correction is required before changing its price.',
  status_code: 409, detail: { code: 'visit_price_settlement_required' } } } } }

beforeEach(() => {
  vi.stubEnv('TZ', 'Europe/Prague'); vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': [jana], '/services/': [massage],
    '/services/5': { ...massage, specialists: [{ id: 7, full_name: 'Eva' }] },
    '/visits/21': paid, '/businesses/me': { currency: 'EUR' },
    '/visits/21/price-corrections': [], '/visits/21/price': quote,
  }))
})

function priceInput() { return screen.getByText('Price', { selector: 'label' }).parentElement!.querySelector('input')! }

it('offers the correction when the api refuses the new price, then saves with the corrected one', async () => {
  vi.mocked(api.put).mockRejectedValueOnce(refused).mockResolvedValue({ data: { id: 21 } })
  vi.mocked(api.post).mockImplementation(async (url) => {
    if (url === '/visits/21/price-corrections') {
      return { data: { replayed: false, quote: { ...quote, total: '1100.00', items: [{ ...quote.items[0], price: '1100.00' }] },
        correction: { id: 1, visit_id: 21, created_at: '2030-05-07T08:00:00Z', old_currency: 'EUR', old_total: '900.00',
          new_currency: 'EUR', new_total: '1100.00', prior_payment_action: 'retained', reason: 'Extra time' } } }
    }
    throw new Error(`unexpected ${url}`)
  })
  renderWithProviders(<VisitForm visitId={21} onSuccess={() => {}} onCancel={() => {}} />)
  await waitFor(() => expect(priceInput()).toHaveValue(900))
  // nothing to correct yet: no correction block
  expect(screen.queryByRole('button', { name: 'Correct the price' })).not.toBeInTheDocument()

  await userEvent.clear(priceInput())
  await userEvent.type(priceInput(), '1100')
  await userEvent.click(screen.getByRole('button', { name: 'Update Visit' }))
  await userEvent.click(await screen.findByRole('button', { name: 'Correct the price' }))
  expect(await screen.findByLabelText('Massage: new price')).toHaveValue('1100')
  await userEvent.type(screen.getByLabelText('Reason'), 'Extra time')
  await userEvent.click(screen.getByRole('button', { name: 'Save the correction' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/21/price-corrections', expect.objectContaining({
    items: [{ item_id: 101, price: '1100' }], currency: 'EUR', prior_payment_action: 'retained' })))
  await waitFor(() => expect(screen.queryByText(/separate settlement correction is required/)).not.toBeInTheDocument())

  await userEvent.click(screen.getByRole('button', { name: 'Update Visit' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledTimes(2))
  expect(vi.mocked(api.put).mock.calls[1][1]).toMatchObject({ price: 1100 })
})
