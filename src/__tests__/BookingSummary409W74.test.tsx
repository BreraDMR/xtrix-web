import { expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import BookingSummary from '../components/booking/BookingSummary'
import { apiError, renderWithProviders } from '../test/render'
import type { PublicServiceOut, PublicSlotOut } from '../api/types'

const service = { id: 7, name: 'Cut', duration_minutes: 60, price: 20 } as PublicServiceOut
const slot = { start: '2030-05-06T08:00:00Z', end: '2030-05-06T09:00:00Z', staff_id: 3 } as PublicSlotOut

function show(error: unknown) {
  renderWithProviders(<BookingSummary services={[service]} staffName="Mia" slot={slot} timezone="Europe/Prague"
    details={{ fullName: 'Guest', phone: '+420777000111', email: '', marketingConsent: false, processingConsent: true } as never}
    currency="EUR" depositType="none" depositValue={0} depositHoldMinutes={15} isSubmitting={false}
    error={error} onConfirm={vi.fn()} onChooseAnotherTime={vi.fn()} onBack={vi.fn()} />)
}

it.each([
  ['a taken time', { code: 'slot_unavailable' }],
  ['an older api without a code', undefined],
])('offers another time for %s', (_name, detail) => {
  show(apiError(409, 'This time is no longer available', detail))
  expect(screen.getByRole('alert')).toHaveTextContent('This time is no longer available')
  expect(screen.getByRole('button', { name: 'Choose another time' })).toBeInTheDocument()
})

it.each([
  ['a request still being saved', 'booking_in_progress', 'Your booking is still being saved, try again in a moment'],
  ['a changed body under the same key', 'booking_request_conflict', 'This booking was already sent with other details'],
])('does not send the guest to another time for %s', (_name, code, message) => {
  show(apiError(409, message, { code }))
  expect(screen.getByRole('alert')).toHaveTextContent(message)
  expect(screen.queryByRole('button', { name: 'Choose another time' })).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Confirm booking' })).toBeEnabled()
})
