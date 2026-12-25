import { beforeEach, describe, expect, it, vi } from 'vitest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ManageBookingPage from '../pages/booking/ManageBooking'
import BookingRules from '../components/schedules/BookingRules'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const inHours = (hours: number) => new Date(Date.now() + hours * 3600_000).toISOString()
const booking = (window: number, startsIn: number) => ({ booking_id: 1, business_name: 'Business A', business_address: null,
  business_phone: null, service_name: 'Service', staff_name: 'Master', start: inHours(startsIn), end: inHours(startsIn + 1),
  timezone: 'UTC', status: 'planned', confirmed_at: null, price: 30, currency: 'EUR', token_expires_at: inHours(startsIn),
  cancel_window_hours: window })

beforeEach(() => { vi.clearAllMocks(); resetStores(); sessionStorage.clear() })

function mount() {
  window.history.replaceState(null, '', '/manage#token=token-A')
  return renderWithProviders(<BrowserRouter><Routes><Route path="/manage" element={<ManageBookingPage />} /></Routes></BrowserRouter>, { router: false })
}

describe('the salon cancel window (R5)', () => {
  it('closes online changes by the salon window, not a fixed day', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: booking(48, 30) })
    mount()
    expect(await screen.findByText(/closed less than 48 hours before the visit/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Cancel booking' })).not.toBeInTheDocument()
  })

  it('names the salon window while changes are open', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: booking(12, 30) })
    mount()
    expect(await screen.findByText(/until 12 hours before the visit/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cancel booking' })).toBeInTheDocument()
  })

  it('lets the owner set the window with the booking rules', async () => {
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({ '/services/': [] }))
    vi.mocked(api.put).mockResolvedValue({ data: {} })
    renderWithProviders(<BookingRules canEdit business={{ id: 1, timezone: 'UTC', booking_horizon_days: 30,
      booking_lead_time_minutes: 0, cancel_window_hours: 24 } as never} />)
    const field = screen.getByLabelText(/Online cancel and reschedule/)
    await userEvent.clear(field)
    await userEvent.type(field, '48')
    await userEvent.click(screen.getByRole('button', { name: 'Save rules' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/1', expect.objectContaining({ cancel_window_hours: 48 })))
  })
})
