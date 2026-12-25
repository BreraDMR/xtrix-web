import { beforeEach, expect, it, vi } from 'vitest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ManageBookingPage from '../pages/booking/ManageBooking'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores } from '../test/render'

// XT-1166: the booking link of a paused salon speaks to the guest, keeps the booking and the salon's contacts
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const GUEST = "The salon isn't taking online changes right now. To cancel or move your visit, contact the salon."
const soon = new Date(Date.now() + 5 * 86400_000).toISOString()
const booking = { booking_id: 9, business_name: 'Salon Anna', business_address: 'Main 1', business_phone: '+420700000001',
  service_name: 'Haircut', staff_name: 'Eva', start: soon, end: soon, timezone: 'UTC', status: 'planned', confirmed_at: null,
  price: 30, currency: 'EUR', token_expires_at: soon, cancel_window_hours: 24 }

beforeEach(() => { vi.clearAllMocks(); resetStores(); sessionStorage.clear() })

function mount() {
  window.history.replaceState(null, '', '/manage#token=token-A')
  return renderWithProviders(<BrowserRouter><Routes><Route path="/manage" element={<ManageBookingPage />} /></Routes></BrowserRouter>, { router: false })
}

it('a blocked salon still shows the booking and how to reach the salon', async () => {
  vi.mocked(api.get).mockRejectedValue(apiError(402, GUEST, { code: 'subscription_required',
    salon: { name: 'Salon Anna', address: 'Main 1', phone: '+420700000001', email: 'hi@anna.cz' },
    booking: { booking_id: 9, service_name: 'Haircut', staff_name: 'Eva', status: 'planned', start: soon, end: soon, timezone: 'UTC' } }))
  mount()
  expect(await screen.findByText('Haircut')).toBeInTheDocument()
  expect(screen.getByText('Eva')).toBeInTheDocument()
  expect(screen.getByText('+420700000001')).toBeInTheDocument()
  expect(screen.getByText(GUEST)).toBeInTheDocument()
  expect(screen.queryByText(/subscription/i)).not.toBeInTheDocument()
})

it('a read-only salon shows the booking without online changes', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { ...booking, changes_available: false } })
  mount()
  expect(await screen.findByText(GUEST)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Cancel booking' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Reschedule' })).not.toBeInTheDocument()
})

it('a refused change on a paused salon says it to the guest, not to the owner', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { ...booking, changes_available: true } })
  vi.mocked(api.post).mockRejectedValue(apiError(402, GUEST, { code: 'subscription_required' }))
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  mount()
  await userEvent.click(await screen.findByRole('button', { name: 'Cancel booking' }))
  const confirm = screen.queryAllByRole('button', { name: /Cancel booking|Yes, cancel/ }).at(-1)
  if (confirm) await userEvent.click(confirm)
  expect(await screen.findByText(GUEST)).toBeInTheDocument()
  expect(screen.queryByText(/subscription is activated/)).not.toBeInTheDocument()
})
