import { beforeEach, expect, it, vi } from 'vitest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { screen, within } from '@testing-library/react'

import api from '../api/client'
import ManageBookingPage from '../pages/booking/ManageBooking'
import { renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// W44: a euro account outside CZ gets the EPC code; the visit number is the transfer text, not a variable symbol
const booking = { booking_id: 41, business_name: 'Salon Berlin', business_address: null, business_phone: null,
  service_name: 'Service', staff_name: 'Master', start: '2030-06-01T10:00:00Z', end: '2030-06-01T11:00:00Z',
  timezone: 'UTC', status: 'planned', confirmed_at: null, price: 45, currency: 'EUR',
  token_expires_at: '2030-06-01T09:00:00Z', telegram_available: false, cancel_window_hours: 24,
  bank_payment: { iban: 'DE89370400440532013000', amount: '45.00', currency: 'EUR', variable_symbol: '41',
    spd: 'BCD\n002\n1\nSCT\n\nSalon Berlin\nDE89370400440532013000\nEUR45.00\n\n\n41', qr_format: 'epc',
    qr_png_base64: 'iVBORw0K' } }

beforeEach(() => { vi.clearAllMocks(); resetStores(); sessionStorage.clear() })

it('calls the visit number the transfer reference for an EPC code', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: booking })
  window.history.replaceState(null, '', '/manage#token=token-A')
  vi.stubGlobal('location', { ...window.location, hash: '#token=token-A', assign: vi.fn() })
  renderWithProviders(<BrowserRouter><Routes><Route path="/manage" element={<ManageBookingPage />} /></Routes></BrowserRouter>, { router: false })
  const block = await screen.findByRole('region', { name: 'Pay by bank transfer' })
  expect(within(block).getByText('Reference')).toBeInTheDocument()
  expect(within(block).queryByText('Variable symbol')).not.toBeInTheDocument()
  expect(within(block).getByText('41')).toBeInTheDocument()
})
