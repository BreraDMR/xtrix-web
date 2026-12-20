import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import InvoiceDetailsCard from '../components/subscription/InvoiceDetailsCard'
import InvoicesCard from '../components/subscription/InvoicesCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))

const party = { name: 'Xtrix s.r.o.', address: 'Praha', ico: '12345678', dic: null, registry: null, vat_payer: false }
const paid: Schema<'InvoiceOut'> = {
  id: 5, number: '2026000001', issued_on: '2026-12-05', supplied_on: '2026-12-05', due_on: '2026-12-05',
  currency: 'EUR', total: '62.00', seller: party, buyer: { ...party, name: 'Růže s.r.o.' }, lines: [], method: 'card', paid_at: '2026-12-05T10:00:00Z',
}
let invoices: Schema<'InvoiceOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  invoices = [paid]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/subscriptions/invoices') return { data: invoices }
    if (url === '/businesses/me') return { data: { id: 9, name: 'Růže', billing_name: null, billing_address: null, ico: null, dic: null } }
    if (url === '/subscriptions/invoices/5/pdf') return { data: new Blob(['%PDF']) }
    throw new Error(`unexpected ${url}`)
  })
  vi.stubGlobal('URL', { ...URL, createObjectURL: vi.fn(() => 'blob:x'), revokeObjectURL: vi.fn() })
})

it('lists the invoices and downloads the PDF', async () => {
  renderWithProviders(<InvoicesCard />)
  expect(await screen.findByText('2026000001')).toBeInTheDocument()
  expect(screen.getByText('05.12.2026')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Download PDF 2026000001' }))
  await waitFor(() =>
    expect(api.get).toHaveBeenCalledWith('/subscriptions/invoices/5/pdf', { responseType: 'blob' }))
})

it('says when there are no invoices yet', async () => {
  invoices = []
  renderWithProviders(<InvoicesCard />)
  expect(await screen.findByText('No invoices yet. One comes with every payment.')).toBeInTheDocument()
})

it('saves the salon invoice details', async () => {
  vi.mocked(api.put).mockResolvedValue({ data: {} })
  renderWithProviders(<InvoiceDetailsCard />)
  await userEvent.type(await screen.findByLabelText('Company name'), 'Růže s.r.o.')
  await userEvent.type(screen.getByLabelText('Company ID (IČO)'), '87654321')
  await userEvent.type(screen.getByLabelText('VAT ID (DIČ)'), 'CZ87654321')
  await userEvent.click(screen.getByRole('button', { name: 'Save details' }))
  expect(api.put).toHaveBeenCalledWith('/businesses/9', {
    billing_name: 'Růže s.r.o.', billing_address: null, ico: '87654321', dic: 'CZ87654321',
  })
  expect(await screen.findByRole('status')).toHaveTextContent('Saved. New invoices will carry these details.')
})
