import { beforeEach, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import VisitorVisit from '../pages/visitor/VisitorVisit'
import { resetStores } from '../test/render'
import { mockVisitorApi, renderVisitor, resetVisitor, signInVisitor } from '../test/visitor'
import type { Schema } from '../api/types'

// W89: a past or cancelled visit offers to book the same services again on the salon's booking page
const past: Schema<'VisitorHistoryVisit'> = {
  id: 812, business_id: 3, start: '2025-11-20T09:00:00Z', end: '2025-11-20T10:30:00Z', status: 'completed', confirmed_at: null,
  service_name: 'Haircut', staff_name: 'Eva', price: { amount: '1050.00', currency: 'CZK' },
  items: [
    { id: 1, position: 1, service_name: 'Styling', staff_name: 'Eva', start: '2025-11-20T10:00:00Z', end: '2025-11-20T10:30:00Z', duration_minutes: 30, price: null },
    { id: 2, position: 0, service_name: 'Haircut', staff_name: 'Eva', start: '2025-11-20T09:00:00Z', end: '2025-11-20T10:00:00Z', duration_minutes: 60, price: null },
    { id: 3, position: 2, service_name: 'Old line', staff_name: null, start: '2025-11-20T10:30:00Z', end: '2025-11-20T10:30:00Z', duration_minutes: 0, price: null },
  ],
  rebook_service_ids: [5, 6],
  business: { name: 'Salon Anna', address: null, phone: null, email: null, timezone: 'Europe/Prague', cancel_window_hours: 24, booking_slug: 'salon-anna' },
}
const closed = { allowed: false, reason: 'booking_cancel_completed' }

const open = (visit: Schema<'VisitorHistoryVisit'>) => {
  mockVisitorApi({
    'GET /visitor/visits/812': { status: 200, data: visit },
    'GET /visitor/visits/812/actions': { status: 200, data: { confirm: closed, cancel: closed, reschedule: closed } },
  })
  renderVisitor({ '/visitor/visits/:visitId': <VisitorVisit /> }, '/visitor/visits/812')
}

beforeEach(() => { resetStores(); resetVisitor(); signInVisitor() })

it('offers the same services on the salon booking page', async () => {
  open(past)
  const link = await screen.findByRole('link', { name: 'Book again' })
  expect(link).toHaveAttribute('href', '/booking/salon-anna?service=5,6')
})

it('offers booking again after a cancelled visit too', async () => {
  open({ ...past, start: '2030-11-20T09:00:00Z', end: '2030-11-20T10:30:00Z', status: 'cancelled' })
  expect(await screen.findByRole('link', { name: 'Book again' })).toBeInTheDocument()
})

it('opens the booking page without a preset when none of the services is offered any more', async () => {
  open({ ...past, rebook_service_ids: [] })
  expect(await screen.findByRole('link', { name: 'Book again' })).toHaveAttribute('href', '/booking/salon-anna')
})

it('does not offer it for an upcoming visit', async () => {
  open({ ...past, start: '2030-11-20T09:00:00Z', end: '2030-11-20T10:30:00Z', status: 'planned' })
  expect(await screen.findByRole('heading', { level: 1, name: 'Salon Anna' })).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: 'Book again' })).not.toBeInTheDocument()
})

it('does not offer it while the salon has online booking off', async () => {
  open({ ...past, business: { ...past.business, booking_slug: null } })
  expect(await screen.findByRole('heading', { level: 1, name: 'Salon Anna' })).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: 'Book again' })).not.toBeInTheDocument()
})
