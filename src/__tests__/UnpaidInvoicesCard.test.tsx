import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import UnpaidInvoicesCard from '../components/platform/UnpaidInvoicesCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

let rows: Schema<'UnpaidInvoiceOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'admin' })
  rows = [{ id: 5, number: '2026000007', issued_on: '2026-12-05', due_on: '2026-12-19', currency: 'CZK',
    total: '490.00', buyer: { name: 'Růže s.r.o.' }, payer_email: 'owner@example.com' }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/platform/invoices/unpaid') return { data: rows }
    throw new Error(`unexpected ${url}`)
  })
})

it('lists invoices waiting for a transfer and marks one paid', async () => {
  vi.mocked(api.post).mockImplementation(async () => { rows = []; return { data: {} } })
  renderWithProviders(<UnpaidInvoicesCard />)
  expect(await screen.findByText('2026000007')).toBeInTheDocument()
  expect(screen.getByText(/Růže s.r.o./)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Money arrived 2026000007' }))
  expect(api.post).toHaveBeenCalledWith('/platform/invoices/5/paid')
  await waitFor(() => expect(screen.queryByText('2026000007')).not.toBeInTheDocument())
})
