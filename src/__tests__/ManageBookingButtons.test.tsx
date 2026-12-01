import { beforeEach, expect, it, vi } from 'vitest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ManageBookingPage from '../pages/booking/ManageBooking'
import api from '../api/client'
import { renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
const booking = { booking_id: 1, business_name: 'Business A', business_address: 'Test address', business_phone: null, service_name: 'Service', staff_name: 'Master', start: '2030-06-01T10:00:00Z', end: '2030-06-01T11:00:00Z', timezone: 'UTC', status: 'planned', confirmed_at: null, price: 30, currency: 'EUR', token_expires_at: '2030-06-01T09:00:00Z' }
beforeEach(() => {
  vi.clearAllMocks(); resetStores(); sessionStorage.clear()
  vi.mocked(api.get).mockResolvedValue({ data: booking })
})
function mount() {
  window.history.replaceState(null, '', '/manage#token=token-A')
  return renderWithProviders(<BrowserRouter><Routes><Route path="/manage" element={<ManageBookingPage />} /></Routes></BrowserRouter>, { router: false })
}
const expectShared = (names: Record<string, string>) => {
  for (const [name, variant] of Object.entries(names)) {
    const button = screen.getByRole('button', { name })
    expect(button, name).toHaveClass('ui-button', `ui-button-${variant}`)
  }
}

it('uses the shared buttons for every booking action', async () => {
  mount()
  await screen.findByText('Business A')
  expectShared({ 'Confirm booking': 'primary', Reschedule: 'secondary', 'Cancel booking': 'danger' })

  await userEvent.click(screen.getByRole('button', { name: 'Reschedule' }))
  expectShared({ 'Move booking': 'primary', Back: 'secondary' })
  await userEvent.click(screen.getByRole('button', { name: 'Back' }))

  await userEvent.click(screen.getByRole('button', { name: 'Cancel booking' }))
  expectShared({ 'Yes, cancel': 'danger' })
  const keep = screen.getAllByRole('button').find(button => button.textContent !== 'Yes, cancel')!
  expect(keep).toHaveClass('ui-button', 'ui-button-secondary')
})
