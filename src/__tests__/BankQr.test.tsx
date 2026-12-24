import { beforeEach, expect, it, vi } from 'vitest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import BankQrCard from '../components/business/BankQrCard'
import ManageBookingPage from '../pages/booking/ManageBooking'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const IBAN = 'CZ6508000000192000145399'
const booking = { booking_id: 41, business_name: 'Business A', business_address: null, business_phone: null,
  service_name: 'Service', staff_name: 'Master', start: '2030-06-01T10:00:00Z', end: '2030-06-01T11:00:00Z',
  timezone: 'UTC', status: 'planned', confirmed_at: null, price: 450, currency: 'CZK',
  token_expires_at: '2030-06-01T09:00:00Z', telegram_available: false, cancel_window_hours: 24 }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); sessionStorage.clear()
})

function mountManage() {
  window.history.replaceState(null, '', '/manage#token=token-A')
  vi.stubGlobal('location', { ...window.location, hash: '#token=token-A', assign: vi.fn() })
  return renderWithProviders(<BrowserRouter><Routes><Route path="/manage" element={<ManageBookingPage />} /></Routes></BrowserRouter>, { router: false })
}

it('shows the QR bank payment with the account, the amount and the variable symbol', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { ...booking, bank_payment: {
    iban: IBAN, amount: '300.00', currency: 'CZK', variable_symbol: '41', spd: 'SPD*1.0*...', qr_png_base64: 'iVBORw0K',
  } } })
  mountManage()
  const block = await screen.findByRole('region', { name: 'Pay by bank transfer' })
  expect(within(block).getByRole('img', { name: 'QR code for the bank transfer' })).toHaveAttribute('src', 'data:image/png;base64,iVBORw0K')
  expect(within(block).getByText(IBAN)).toBeInTheDocument()
  expect(within(block).getByText('41')).toBeInTheDocument()
  expect(within(block).getByText(/300/)).toBeInTheDocument()
})

it('shows no payment block when the salon takes no QR payment', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { ...booking, bank_payment: null } })
  mountManage()
  await screen.findByText('Business A')
  expect(screen.queryByRole('region', { name: 'Pay by bank transfer' })).not.toBeInTheDocument()
})

it('lets the owner set and clear the IBAN', async () => {
  signIn({ id: 2, role: 'business_owner', business_id: 7 })
  vi.mocked(api.get).mockResolvedValue({ data: { id: 7, name: 'Salon', currency: 'CZK', payment_iban: null } })
  vi.mocked(api.put).mockResolvedValue({ data: { id: 7, payment_iban: IBAN } })
  renderWithProviders(<BankQrCard />)
  const field = await screen.findByLabelText('IBAN')
  await userEvent.type(field, 'cz65 0800 0000 1920 0014 5399')
  await userEvent.click(screen.getByRole('button', { name: 'Save IBAN' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/7', { payment_iban: 'cz65 0800 0000 1920 0014 5399' }))
  expect(await screen.findByRole('status')).toHaveTextContent('Saved')

  await userEvent.clear(field)
  await userEvent.click(screen.getByRole('button', { name: 'Save IBAN' }))
  await waitFor(() => expect(api.put).toHaveBeenLastCalledWith('/businesses/7', { payment_iban: null }))
})
