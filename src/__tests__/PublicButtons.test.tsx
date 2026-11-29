import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import api from '../api/client'
import BookingPage from '../pages/booking/BookingPage'
import Unsubscribe from '../pages/Unsubscribe'
import PublicFeatureGate from '../components/subscription/PublicFeatureGate'
import { apiError, renderWithProviders, resetStores, routes } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// Every button and link on the public client pages, clicked in order: each one has to move
// the visitor somewhere or call the API - none may be a dead control after the redesign.

const DAY_1 = '2030-03-04'
const DAY_2 = '2030-03-05'
const SLOT_1 = '2030-03-04T09:00:00Z'
const SLOT_2 = '2030-03-05T13:00:00Z'

const business = {
  name: 'Button Salon', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague',
  description: null, address: null, phone: null, email: null,
  deposit_type: null, deposit_value: 0, deposit_hold_minutes: 30,
}
const services = [
  { id: 7, name: 'Cut', duration_minutes: 30, price: 40 },
  { id: 8, name: 'Colour', duration_minutes: 60, price: 70 },
]
const staff = [{ id: 3, full_name: 'Mia Master', position: 'Master' }]

function bookingApi(slots: unknown) {
  vi.mocked(api.get).mockImplementation(routes({
    '/public/booking/demo': business,
    '/public/booking/demo/services': services,
    '/public/booking/demo/staff': staff,
    '/public/booking/demo/slots': slots,
  }) as never)
}

function renderBooking() {
  return renderWithProviders(
    <MemoryRouter initialEntries={['/booking/demo']}>
      <Routes><Route path="/booking/:slug" element={<BookingPage />} /></Routes>
    </MemoryRouter>,
    { router: false },
  )
}

const heading = (name: string) => screen.findByRole('heading', { name })
const button = (name: string | RegExp) => screen.getByRole('button', { name })

beforeEach(() => {
  resetStores()
  vi.clearAllMocks()
  window.history.replaceState(null, '', '/')
})

describe('public booking buttons', () => {
  it('walks every step forward and back, then books and starts over', async () => {
    bookingApi({
      timezone: 'Europe/Prague',
      days: [
        { date: DAY_1, slots: [{ start: SLOT_1, staff_id: 3 }] },
        { date: DAY_2, slots: [{ start: SLOT_2, staff_id: 3 }] },
      ],
    })
    vi.mocked(api.post).mockResolvedValue({ data: {
      id: 91, start: SLOT_2, end: '2030-03-05T13:30:00Z', service_name: 'Cut', staff_id: 3,
      staff_name: 'Mia Master', price: 40, currency: 'EUR', status: 'planned',
      timezone: 'Europe/Prague', manage_token: 'manage-91', payment: null,
    } })
    renderBooking()

    // service: Continue is off until a service is picked; a second click unpicks it
    await heading('Choose a service')
    expect(button('Continue')).toBeDisabled()
    await userEvent.click(await screen.findByRole('button', { name: /Colour/ }))
    expect(button('Continue')).toBeEnabled()
    await userEvent.click(screen.getByRole('button', { name: /Colour/ }))
    expect(button('Continue')).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: /Cut/ }))
    await userEvent.click(button('Continue'))

    // staff: Back -> service, forward again, "any master"
    await heading('Choose a master')
    await userEvent.click(button('Back'))
    await heading('Choose a service')
    await userEvent.click(button('Continue'))
    await userEvent.click(await screen.findByRole('button', { name: 'Any available master' }))

    // time: Back -> staff, then a named master; switch day and pick that day's slot
    await heading('Choose a date and time')
    await userEvent.click(button('Back'))
    await heading('Choose a master')
    await userEvent.click(await screen.findByRole('button', { name: /Mia Master/ }))
    await heading('Choose a date and time')
    const slotsDay1 = await screen.findAllByRole('button', { name: /\d{2}:\d{2}/ })
    expect(slotsDay1).toHaveLength(1)
    const dayButtons = within(screen.getByRole('main')).getAllByRole('button').filter((b) => b.hasAttribute('aria-pressed') && !/\d{2}:\d{2}/.test(b.textContent ?? ''))
    expect(dayButtons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false'])
    await userEvent.click(dayButtons[1])
    expect(dayButtons[1]).toHaveAttribute('aria-pressed', 'true')
    const slotsDay2 = await screen.findAllByRole('button', { name: /\d{2}:\d{2}/ })
    expect(slotsDay2[0].textContent).not.toBe(slotsDay1[0].textContent)
    await userEvent.click(slotsDay2[0])

    // contact: Back -> time, Continue validates, then goes to the summary
    await heading('Your details')
    await userEvent.click(button('Back'))
    await heading('Choose a date and time')
    await userEvent.click((await screen.findAllByRole('button', { name: /\d{2}:\d{2}/ }))[0])
    await heading('Your details')
    await userEvent.click(button('Continue'))
    expect(screen.getByRole('heading', { name: 'Your details' })).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText(/Name/), 'Nora Guest')
    await userEvent.type(screen.getByLabelText('Email'), 'nora@example.com')
    await userEvent.click(screen.getByLabelText(/I agree that the salon may process my details/i))
    await userEvent.click(button('Continue'))

    // summary: Back -> contact keeps the details, Confirm books
    await heading('Check your booking')
    await userEvent.click(button('Back'))
    await heading('Your details')
    expect(screen.getByLabelText(/Name/)).toHaveValue('Nora Guest')
    await userEvent.click(button('Continue'))
    await heading('Check your booking')
    await userEvent.click(button('Confirm booking'))

    await heading('You are booked')
    expect(api.post).toHaveBeenCalledWith('/public/booking/demo/bookings',
      expect.objectContaining({ service_id: 7, staff_id: 3, start: SLOT_2 }))
    expect(screen.getByRole('link', { name: 'Manage this booking' })).toHaveAttribute('href', '/manage#token=manage-91')

    await userEvent.click(button('Book another time'))
    await heading('Choose a service')
  })

  it('opens the waitlist from an empty week and comes back with "Don\'t join"', async () => {
    bookingApi({ timezone: 'Europe/Prague', days: [] })
    renderBooking()
    await userEvent.click(await screen.findByRole('button', { name: /Cut/ }))
    await userEvent.click(button('Continue'))
    await userEvent.click(await screen.findByRole('button', { name: /Mia Master/ }))

    await screen.findByText('No free times in the next two weeks.')
    await userEvent.click(button('Join the waitlist'))
    await heading('Waitlist request')
    await userEvent.click(button("Don't join"))
    await heading('Choose a date and time')
  })

  it('retries a failed slot load', async () => {
    let calls = 0
    const ok = routes({
      '/public/booking/demo': business,
      '/public/booking/demo/services': services,
      '/public/booking/demo/staff': staff,
      '/public/booking/demo/slots': { timezone: 'Europe/Prague', days: [{ date: DAY_1, slots: [{ start: SLOT_1, staff_id: 3 }] }] },
    })
    vi.mocked(api.get).mockImplementation(((url: string, config: unknown) => {
      if (url === '/public/booking/demo/slots' && calls++ === 0) return Promise.reject(apiError(500, 'boom'))
      return (ok as (u: string, c: unknown) => unknown)(url, config)
    }) as never)
    renderBooking()
    await userEvent.click(await screen.findByRole('button', { name: /Cut/ }))
    await userEvent.click(button('Continue'))
    await userEvent.click(await screen.findByRole('button', { name: /Mia Master/ }))

    await userEvent.click(await screen.findByRole('button', { name: 'Retry' }))
    expect(await screen.findAllByRole('button', { name: /\d{2}:\d{2}/ })).toHaveLength(1)
  })
})

describe('unsubscribe buttons', () => {
  const preview = { status: 'subscribed', business_name: 'Button Salon', email: 'nora@example.com' }
  const renderAt = (hash: string) => {
    window.history.replaceState(null, '', `/unsubscribe${hash}`)
    return renderWithProviders(<Unsubscribe />)
  }

  it('unsubscribes with the button', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: preview })
    vi.mocked(api.post).mockResolvedValue({ data: { ...preview, status: 'unsubscribed' } })
    renderAt('#token=unsub-1')
    await userEvent.click(await screen.findByRole('button', { name: 'Unsubscribe' }))
    expect(api.post).toHaveBeenCalledWith('/public/campaigns/unsubscribe', { token: 'unsub-1' })
    expect(await screen.findByText(/You are unsubscribed/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Unsubscribe' })).not.toBeInTheDocument()
  })

  it('shows an error when the unsubscribe call fails and keeps the button', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: preview })
    vi.mocked(api.post).mockRejectedValue(apiError(500, 'down'))
    renderAt('#token=unsub-2')
    await userEvent.click(await screen.findByRole('button', { name: 'Unsubscribe' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not unsubscribe. Try again.')
    expect(button('Unsubscribe')).toBeEnabled()
  })

  it('retries a failed preview', async () => {
    vi.mocked(api.get).mockRejectedValueOnce(apiError(500, 'down')).mockResolvedValue({ data: preview })
    renderAt('#token=unsub-3')
    await userEvent.click(await screen.findByRole('button', { name: 'Retry' }))
    expect(await screen.findByRole('button', { name: 'Unsubscribe' })).toBeInTheDocument()
    expect(screen.getByText('Button Salon')).toBeInTheDocument()
  })

  it('links home when the token is missing or invalid', async () => {
    renderAt('')
    expect(screen.getByRole('link', { name: 'Go to the website' })).toHaveAttribute('href', '/')
  })

  it('has no retry for an invalid link, only the way home', async () => {
    vi.mocked(api.get).mockRejectedValue(apiError(404, 'gone'))
    renderAt('#token=bad')
    expect(await screen.findByText('This unsubscribe link is invalid or incomplete.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Retry' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go to the website' })).toHaveAttribute('href', '/')
  })
})

describe('public feature gate', () => {
  it('sends the visitor back to sign in when a feature is off', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/offers': { offers: [], version: 't', pilot_mode: true, email_available: true, checkout_available: false, registration_requires_invitation: false },
    }) as never)
    renderWithProviders(
      <MemoryRouter initialEntries={['/gift/demo']}>
        <Routes>
          <Route path="/gift/demo" element={<PublicFeatureGate feature="payments"><p>gift page</p></PublicFeatureGate>} />
          <Route path="/login" element={<p>login page</p>} />
        </Routes>
      </MemoryRouter>,
      { router: false },
    )
    await userEvent.click(await screen.findByRole('link', { name: 'Back to sign in' }))
    await waitFor(() => expect(screen.getByText('login page')).toBeInTheDocument())
    expect(screen.queryByText('gift page')).not.toBeInTheDocument()
  })
})
