import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PromoCodesCard from '../components/loyalty/PromoCodesCard'
import api from '../api/client'
import type { Schema } from '../api/types'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn() } }))

const spring: Schema<'PromoCodeOut'> = { id: 1, code: 'SPRING10', percent: '10.00', amount: null, currency: null,
  starts_on: null, ends_on: '2030-05-31', max_uses: 50, once_per_client: true, is_active: true, uses: 3 }
const flat: Schema<'PromoCodeOut'> = { ...spring, id: 2, code: 'FLAT200', percent: null, amount: '200.00', currency: 'CZK',
  ends_on: null, max_uses: null, is_active: false, uses: 0 }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(routes({ '/loyalty/promo-codes': [spring, flat] }))
})

it('lists the codes with their discount, end and uses', async () => {
  renderWithProviders(<PromoCodesCard />)
  const row = (await screen.findByText('SPRING10')).closest('li')!
  expect(within(row).getByText(/10 %/)).toBeInTheDocument()
  expect(within(row).getByText(/3 \/ 50/)).toBeInTheDocument()
  const other = screen.getByText('FLAT200').closest('li')!
  expect(within(other).getByText(/200\.00 CZK/)).toBeInTheDocument()
  expect(within(other).getByRole('checkbox', { name: /active/i })).not.toBeChecked()
})

it('makes a percent code and an amount code', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: spring })
  renderWithProviders(<PromoCodesCard />)
  await screen.findByText('SPRING10')
  await userEvent.type(screen.getByLabelText('Code'), 'summer5')
  await userEvent.type(screen.getByLabelText('Discount'), '5')
  await userEvent.click(screen.getByRole('button', { name: 'Add code' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/loyalty/promo-codes',
    { code: 'summer5', percent: '5', once_per_client: true }))
  await userEvent.selectOptions(screen.getByLabelText('Kind'), 'amount')
  await userEvent.type(screen.getByLabelText('Code'), 'GIFT150')
  await userEvent.type(screen.getByLabelText('Discount'), '150')
  await userEvent.type(screen.getByLabelText('Uses in total'), '20')
  await userEvent.click(screen.getByRole('button', { name: 'Add code' }))
  await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/loyalty/promo-codes',
    { code: 'GIFT150', amount: '150', max_uses: 20, once_per_client: true }))
})

it('switches a code off and says why a code was refused', async () => {
  vi.mocked(api.patch).mockResolvedValue({ data: { ...spring, is_active: false } })
  vi.mocked(api.post).mockRejectedValue(apiError(409, 'The salon already has this code.'))
  renderWithProviders(<PromoCodesCard />)
  const row = (await screen.findByText('SPRING10')).closest('li')!
  await userEvent.click(within(row).getByRole('checkbox', { name: /active/i }))
  await waitFor(() => expect(api.patch).toHaveBeenCalledWith('/loyalty/promo-codes/1', { is_active: false }))
  await userEvent.type(screen.getByLabelText('Code'), 'SPRING10')
  await userEvent.type(screen.getByLabelText('Discount'), '10')
  await userEvent.click(screen.getByRole('button', { name: 'Add code' }))
  expect(await screen.findByText('The salon already has this code.')).toBeInTheDocument()
})
