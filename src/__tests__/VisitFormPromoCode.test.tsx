import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))
const jana = { id: 3, full_name: 'Jana Nováková' }
const massage = { id: 5, name: 'Massage', duration_minutes: 60, price: 900, is_active: true, specialist_id: 7 }

beforeEach(() => {
  vi.stubEnv('TZ', 'Europe/Prague'); vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': [jana], '/services/': [massage],
    '/services/5': { ...massage, specialists: [{ id: 7, full_name: 'Eva' }] }, '/businesses/me': { currency: 'EUR' },
    '/loyalty/balance/3': { points: 40, cashback: 0, cashback_currency: null, cashback_balances: [] },
  }))
  vi.mocked(api.post).mockImplementation(async (url: string) => ({ data: url === '/visits/' ? { id: 22 } : {} }))
})

async function newVisitFor(code: string, points = 0) {
  renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
  const client = await screen.findByRole('option', { name: 'Jana Nováková' })
  await userEvent.selectOptions(client.closest('select')!, '3')
  const service = await screen.findByRole('option', { name: 'Massage (60 min)' })
  await userEvent.selectOptions(service.closest('select')!, '5')
  await userEvent.click(screen.getByRole('button', { name: /more options/i }))
  const promo = await screen.findByLabelText('Promo code')
  await userEvent.type(promo, code)
  if (points) await userEvent.type(screen.getByLabelText(/points to use/i), String(points))
  await userEvent.click(screen.getByRole('button', { name: 'Create Visit' }))
}

it('applies a promo code to the saved visit before the bonuses', async () => {
  await newVisitFor('spring10', 40)
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/loyalty/use-points', expect.anything(), expect.anything()))
  const calls = vi.mocked(api.post).mock.calls.map(([url, body]) => [url, body])
  expect(calls[1]).toEqual(['/loyalty/promo-codes/apply', { code: 'spring10', visit_id: 22, client_id: 3 }])
  expect(calls[2][0]).toBe('/loyalty/use-points')
})

it('keeps the saved visit and says why when the code is refused', async () => {
  vi.mocked(api.post).mockImplementation(async (url: string) => {
    if (url === '/visits/') return { data: { id: 22 } }
    throw apiError(400, 'This promo code is not valid now.')
  })
  await newVisitFor('OLD')
  expect(await screen.findByText('This promo code is not valid now.')).toBeInTheDocument()
  expect(api.post).not.toHaveBeenCalledWith('/loyalty/use-points', expect.anything(), expect.anything())
})
