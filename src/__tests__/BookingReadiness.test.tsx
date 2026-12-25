import { expect, it } from 'vitest'
import { screen } from '@testing-library/react'

import BookingReadiness from '../components/business/BookingReadiness'
import type { PublicBookingSettingsOut } from '../api/types'
import { renderWithProviders, resetStores } from '../test/render'

// W78 (BK review 19.11, leftover 3): "a service and a schedule" was the whole checklist, so a
// schedule too short for any service still said "ready" while guests saw empty days. The api
// now names the first day with free time; the checklist shows it, or warns when there is none.

const BASE: PublicBookingSettingsOut = {
  slug: 'studio-nova', is_enabled: true, has_bookable_service: true, has_schedule: true,
  deposit_type: 'none', deposit_value: 0, deposit_hold_minutes: 30, payments_available: false, guest_emails_on: true,
}

function show(settings: Partial<PublicBookingSettingsOut>) {
  resetStores()
  return renderWithProviders(<BookingReadiness settings={{ ...BASE, ...settings }} />)
}

it('shows the first day a guest can book and calls the link ready', () => {
  show({ first_free_day: '2030-03-05' })
  expect(screen.getByText(/Guests can book from/)).toHaveTextContent(/5 March/)
  expect(screen.getByText('Ready to accept bookings')).toBeInTheDocument()
})

it('warns when services and hours exist but no time is free', () => {
  show({ first_free_day: null })
  expect(screen.getByText(/No free time in the next 14 days/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Check working hours' })).toHaveAttribute('href', '/app/schedules')
  expect(screen.getByText('Not ready for bookings yet')).toBeInTheDocument()
  expect(screen.getByText(/guests won't see any free times/)).toBeInTheDocument()
})

it('says nothing about free time while services or hours are missing', () => {
  show({ has_schedule: false, first_free_day: null })
  expect(screen.queryByText(/No free time in the next 14 days/)).not.toBeInTheDocument()
  expect(screen.getByText('The master has no working hours')).toBeInTheDocument()
  expect(screen.getByText('Not ready for bookings yet')).toBeInTheDocument()
})

it('keeps the old checklist when the api does not report free time yet', () => {
  show({})
  expect(screen.queryByText(/Guests can book from/)).not.toBeInTheDocument()
  expect(screen.queryByText(/No free time/)).not.toBeInTheDocument()
  expect(screen.getByText('Ready to accept bookings')).toBeInTheDocument()
})

it('warns that guests get no e-mails, and keeps quiet once they do', () => {
  const { unmount } = show({ first_free_day: '2030-03-05', guest_emails_on: false })
  expect(screen.getByText('Guests get no confirmation or reminder by e-mail.')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Turn messages on' })).toHaveAttribute('href', '/app/notifications')
  // the link itself still works
  expect(screen.getByText('Ready to accept bookings')).toBeInTheDocument()
  unmount()
  show({ first_free_day: '2030-03-05', guest_emails_on: true })
  expect(screen.queryByText('Guests get no confirmation or reminder by e-mail.')).not.toBeInTheDocument()
})
