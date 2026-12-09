import { beforeEach, expect, it, vi } from 'vitest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ManageBookingPage from '../pages/booking/ManageBooking'
import api from '../api/client'
import { renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
const booking = { booking_id: 1, business_name: 'Business A', business_address: null, business_phone: null, service_name: 'Service', staff_name: 'Master', start: '2030-06-01T10:00:00Z', end: '2030-06-01T11:00:00Z', timezone: 'UTC', status: 'planned', confirmed_at: null, price: 30, currency: 'EUR', token_expires_at: '2030-06-01T09:00:00Z', telegram_available: true }
const assign = vi.fn()

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); sessionStorage.clear()
  vi.mocked(api.get).mockResolvedValue({ data: booking })
})

function mount() {
  window.history.replaceState(null, '', '/manage#token=token-A')
  // only after the hash is set: the page reads the token from it
  vi.stubGlobal('location', { ...window.location, hash: '#token=token-A', assign })
  return renderWithProviders(<BrowserRouter><Routes><Route path="/manage" element={<ManageBookingPage />} /></Routes></BrowserRouter>, { router: false })
}

it('opens the salon bot with a one-time link', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { url: 'https://t.me/linie_bot?start=abc' } })
  mount()
  await userEvent.click(await screen.findByRole('button', { name: 'Open Telegram' }))
  expect(api.post).toHaveBeenCalledWith('/public/booking-management/telegram', undefined, { headers: { 'X-Booking-Token': 'token-A' } })
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://t.me/linie_bot?start=abc'))
})

it('offers nothing when the salon has no bot', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { ...booking, telegram_available: false } })
  mount()
  await screen.findByText('Business A')
  expect(screen.queryByRole('button', { name: 'Open Telegram' })).not.toBeInTheDocument()
})
