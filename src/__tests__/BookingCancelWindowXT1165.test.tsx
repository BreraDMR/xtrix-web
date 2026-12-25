import { expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import BookingSummary from '../components/booking/BookingSummary'
import { renderWithProviders } from '../test/render'
import type { PublicServiceOut, PublicSlotOut } from '../api/types'

// XT-1165: the guest learns the online cancel window before confirming
const service = { id: 7, name: 'Cut', duration_minutes: 60, price: 20 } as PublicServiceOut
const slot = { start: '2030-05-06T08:00:00Z', end: '2030-05-06T09:00:00Z', staff_id: 3 } as PublicSlotOut

function show(cancelWindowHours: number) {
  renderWithProviders(<BookingSummary services={[service]} staffName="Mia" slot={slot} timezone="Europe/Prague"
    details={{ fullName: 'Guest', phone: '+420777000111', email: '', marketingConsent: false, processingConsent: true } as never}
    currency="EUR" depositType="none" depositValue={0} depositHoldMinutes={15} cancelWindowHours={cancelWindowHours}
    isSubmitting={false} error={null} onConfirm={vi.fn()} onChooseAnotherTime={vi.fn()} onBack={vi.fn()} />)
}

it('names the salon window before the guest confirms', () => {
  show(48)
  expect(screen.getByText(/cancel or move this booking online until 48 hours before the visit/)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Confirm booking' })).toBeInTheDocument()
})

it('says until the visit starts for a salon without a window', () => {
  show(0)
  expect(screen.getByText(/cancel or move this booking online until the visit starts/)).toBeInTheDocument()
})
