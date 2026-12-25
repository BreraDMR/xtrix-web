import { afterAll, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitorVisit from '../pages/visitor/VisitorVisit'
import TimeStep from '../components/booking/TimeStep'
import { renderWithProviders, resetStores } from '../test/render'
import { error, mockVisitorApi, renderVisitor, resetVisitor, signInVisitor } from '../test/visitor'
import type { Schema } from '../api/types'

// XT-1164: a refused move keeps the form and says why; "choose another time" stays on the chosen day
const originalShow = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal')
Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: function(this: HTMLDialogElement) { this.open = true } })
afterAll(() => { if (originalShow) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShow) })

const visit: Schema<'VisitorHistoryVisit'> = {
  id: 812, business_id: 3, start: '2030-11-20T09:00:00Z', end: '2030-11-20T10:00:00Z', status: 'planned', confirmed_at: null,
  service_name: 'Haircut', staff_name: 'Eva', price: { amount: '650.00', currency: 'CZK' }, items: [],
  business: { name: 'Salon Anna', address: 'Main 1', phone: null, email: null, timezone: 'Europe/Prague', cancel_window_hours: 24 },
} as never
const allowed = { allowed: true, reason: null }

beforeEach(() => { resetStores(); resetVisitor(); signInVisitor() })

it.each([
  ['booking_reschedule_outside_hours', 'The salon or your master doesn\'t work at this time; pick a time within the working hours'],
  ['booking_reschedule_too_soon', 'This time is too soon for the salon; pick a later time'],
])('keeps the new time form open with the reason %s', async (code, message) => {
  mockVisitorApi({
    'GET /visitor/visits/812': { status: 200, data: visit },
    'GET /visitor/visits/812/actions': { status: 200, data: { confirm: allowed, cancel: allowed, reschedule: allowed } },
    'POST /visitor/visits/812/reschedule': error(409, message, { code }),
  })
  renderVisitor({ '/visitor/visits/:visitId': <VisitorVisit /> }, '/visitor/visits/812')
  await userEvent.click(await screen.findByRole('button', { name: 'Change the time' }))
  const dialog = screen.getByRole('dialog', { name: 'New time' })
  await userEvent.click(within(dialog).getByRole('button', { name: 'Move the visit' }))
  expect(await within(dialog).findByRole('alert')).toHaveTextContent(message)
  expect(screen.getByRole('dialog', { name: 'New time' })).toBeInTheDocument()
})

it('opens the times on the day the guest had chosen', () => {
  const slot = (start: string) => ({ start, end: start, staff_id: 1 })
  const days = [
    { date: '2030-05-06', slots: [slot('2030-05-06T08:00:00Z')] },
    { date: '2030-05-07', slots: [slot('2030-05-07T08:00:00Z'), slot('2030-05-07T09:00:00Z')] },
  ]
  renderWithProviders(<TimeStep days={days as never} timezone="UTC" selectedStart={null} preferredDay="2030-05-07"
    isLoading={false} isError={false} onRetry={vi.fn()} onSelect={vi.fn()} onBack={vi.fn()} />)
  const pressed = screen.getAllByRole('button').filter((button) => button.getAttribute('aria-pressed') === 'true')
  expect(pressed).toHaveLength(1)
  expect(pressed[0]).toHaveTextContent('7')
})
