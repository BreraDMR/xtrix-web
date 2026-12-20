import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import BankTransferButton from '../components/subscription/BankTransferButton'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

const party = { name: 'Xtrix s.r.o.', address: 'Praha', ico: '12345678' }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
})

it('issues an invoice and shows how to pay it', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: {
    id: 5, number: '2026000007', issued_on: '2026-12-05', supplied_on: '2026-12-05', due_on: '2026-12-19',
    currency: 'CZK', total: '490.00', seller: party, buyer: party, lines: [], method: 'bank_transfer',
    paid_at: null, bank_account: 'CZ65 0800 0000 1920 0014 5399',
  } })
  renderWithProviders(<BankTransferButton planId={3} />)
  await userEvent.click(screen.getByRole('button', { name: 'Pay by invoice' }))
  expect(api.post).toHaveBeenCalledWith('/subscriptions/bank-transfer', { plan_id: 3 })
  const box = await screen.findByRole('status')
  expect(box).toHaveTextContent('CZ65 0800 0000 1920 0014 5399')
  expect(box).toHaveTextContent('2026000007')
  expect(box).toHaveTextContent('19.12.2026')
  expect(box).toHaveTextContent('490.00 CZK')
})

it('asks to pay the open invoice first', async () => {
  vi.mocked(api.post).mockRejectedValue({ isAxiosError: true, response: { status: 409, data: { detail: { code: 'bank_transfer_unpaid_invoice' } } } })
  renderWithProviders(<BankTransferButton planId={3} />)
  await userEvent.click(screen.getByRole('button', { name: 'Pay by invoice' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Pay the open invoice first')
})
