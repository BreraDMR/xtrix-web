import { afterAll, beforeEach, expect, it, vi } from 'vitest'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitorVisit from '../pages/visitor/VisitorVisit'
import ManageBookingPage from '../pages/booking/ManageBooking'
import api from '../api/client'
import { renderWithProviders, resetStores } from '../test/render'
import { mockVisitorApi, renderVisitor, resetVisitor, signInVisitor } from '../test/visitor'

// XT-1199: moving a visit offers the free times of the guest's own visit
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))
const originalShow = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal')
Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: function(this: HTMLDialogElement) { this.open = true } })
afterAll(() => { if (originalShow) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShow) })

const allowed = { allowed: true, reason: null }
const visit = {
  id: 812, business_id: 3, start: '2030-11-20T09:00:00Z', end: '2030-11-20T10:00:00Z', status: 'planned', confirmed_at: null,
  service_name: 'Haircut', staff_name: 'Eva', price: { amount: '650.00', currency: 'CZK' }, items: [],
  business: { name: 'Salon Anna', address: 'Main 1', phone: null, email: null, timezone: 'Europe/Prague', cancel_window_hours: 24 },
}

beforeEach(() => { vi.clearAllMocks(); resetStores(); resetVisitor(); signInVisitor(); sessionStorage.clear() })

it('the visitor picks a free time and moves the visit to it', async () => {
  const { calls } = mockVisitorApi({
    'GET /visitor/visits/812': { status: 200, data: visit },
    'GET /visitor/visits/812/actions': { status: 200, data: { confirm: allowed, cancel: allowed, reschedule: allowed } },
    'GET /visitor/visits/812/reschedule-slots': { status: 200, data: { timezone: 'Europe/Prague', days: [
      { date: '2030-11-21', slots: [{ start: '2030-11-21T13:30:00Z', staff_id: 4 }] }] } },
    'POST /visitor/visits/812/reschedule': { status: 204, data: null },
  })
  renderVisitor({ '/visitor/visits/:visitId': <VisitorVisit /> }, '/visitor/visits/812')
  await userEvent.click(await screen.findByRole('button', { name: 'Change the time' }))
  const dialog = screen.getByRole('dialog', { name: 'New time' })
  await userEvent.click(await within(dialog).findByRole('button', { name: '14:30' }))
  expect(within(dialog).getByLabelText('Day')).toHaveValue('2030-11-21')
  expect(within(dialog).getByLabelText('Time')).toHaveValue('14:30')
  await userEvent.click(within(dialog).getByRole('button', { name: 'Move the visit' }))
  await waitFor(() => expect(calls.some((call) => call.url?.endsWith('/reschedule'))).toBe(true))
  expect(JSON.parse(String(calls.find((call) => call.url?.endsWith('/reschedule'))?.data))).toEqual({ start: '2030-11-21T13:30:00.000Z' })
})

it('the booking link picks a free time and moves the booking to it', async () => {
  const start = new Date(Date.now() + 5 * 86400_000)
  start.setUTCHours(9, 0, 0, 0)
  const free = new Date(start.getTime() + 86400_000)
  free.setUTCHours(10, 0, 0, 0)
  const booking = (at: Date) => ({ booking_id: 1, business_name: 'Business A', business_address: null, business_phone: null,
    service_name: 'Service', staff_name: 'Master', start: at.toISOString(), end: at.toISOString(), timezone: 'UTC',
    status: 'planned', confirmed_at: null, price: 30, currency: 'EUR', token_expires_at: at.toISOString(), cancel_window_hours: 24 })
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/public/booking-management/reschedule-slots') return { data: { timezone: 'UTC', days: [
      { date: free.toISOString().slice(0, 10), slots: [{ start: free.toISOString().replace('.000', ''), staff_id: 4 }] }] } }
    return { data: booking(start) }
  })
  vi.mocked(api.post).mockResolvedValue({ data: booking(free) })
  window.history.replaceState(null, '', '/manage#token=token-A')
  renderWithProviders(<BrowserRouter><Routes><Route path="/manage" element={<ManageBookingPage />} /></Routes></BrowserRouter>, { router: false })
  await userEvent.click(await screen.findByRole('button', { name: 'Reschedule' }))
  await userEvent.click(await screen.findByRole('button', { name: '10:00' }))
  await userEvent.click(screen.getByRole('button', { name: 'Move booking' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/public/booking-management/reschedule',
    { start: free.toISOString() }, expect.anything()))
})
