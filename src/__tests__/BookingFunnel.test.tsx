import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import api from '../api/client'
import BookingFunnelPanel from '../components/analytics/BookingFunnelPanel'
import BookingPage from '../pages/booking/BookingPage'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const START = '2026-11-02T09:00:00Z'

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
})

function renderPage(entry: string) {
  vi.mocked(api.get).mockImplementation(routes({
    '/public/booking/demo': {
      name: 'Funnel Salon', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague',
      description: null, address: null, phone: null, email: null, deposit_type: 'none',
    },
    '/public/booking/demo/services': [{ id: 7, name: 'Cut', duration_minutes: 30, price: 40 }],
    '/public/booking/demo/staff': [{ id: 3, full_name: 'Mia Master', position: 'Master' }],
    '/public/booking/demo/slots': {
      timezone: 'Europe/Prague', days: [{ date: '2026-11-02', slots: [{ start: START, staff_id: 3 }] }],
    },
  }) as never)
  vi.mocked(api.post).mockImplementation(async (url) => (url.endsWith('/funnel') ? { data: null } : { data: {
    id: 77, start: START, end: '2026-11-02T09:30:00Z', service_name: 'Cut', staff_id: 3, staff_name: 'Mia Master',
    price: 40, currency: 'EUR', status: 'planned', timezone: 'Europe/Prague', manage_token: 'm', payment: null,
  } }) as never)
  renderWithProviders(
    <MemoryRouter initialEntries={[entry]}>
      <Routes><Route path="/booking/:slug" element={<BookingPage />} /></Routes>
    </MemoryRouter>,
    { router: false },
  )
}

const funnelCalls = () => vi.mocked(api.post).mock.calls.filter(([url]) => url === '/public/booking/demo/funnel')

describe('booking page funnel', () => {
  it('reports each step once with the link source and sends the source with the booking', async () => {
    renderPage('/booking/demo?utm_source=instagram&utm_medium=bio&utm_campaign=spring')
    await userEvent.click(await screen.findByRole('button', { name: /Cut/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    await userEvent.click(await screen.findByRole('button', { name: /Mia Master/ }))
    await userEvent.click(await screen.findByRole('button', { name: /\d{2}:\d{2}/ }))
    // back to the times and a second pick are still one "time" step
    await userEvent.click(screen.getByRole('button', { name: 'Back' }))
    await userEvent.click(await screen.findByRole('button', { name: /\d{2}:\d{2}/ }))
    await userEvent.type(screen.getByLabelText(/^Name/), 'Nora Guest')
    await userEvent.type(screen.getByLabelText('Email'), 'nora@example.com')
    await userEvent.click(
      screen.getByLabelText(/I agree that the salon may process my details to create and manage this booking/i))
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Confirm booking' }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/public/booking/demo/bookings', expect.objectContaining({
      utm_source: 'instagram', utm_medium: 'bio', utm_campaign: 'spring',
    })))
    expect(funnelCalls().map(([, body]) => body)).toEqual([
      { step: 'opened', source: 'instagram' },
      { step: 'service', source: 'instagram' },
      { step: 'time', source: 'instagram' },
    ])
  })

  it('reports a plain link without a source, and a broken counter never stops the booking', async () => {
    renderPage('/booking/demo?service=7')
    vi.mocked(api.post).mockImplementation(async (url) => {
      if (url.endsWith('/funnel')) throw new Error('offline')
      return { data: null }
    })
    expect(await screen.findByRole('button', { name: /Mia Master/ })).toBeInTheDocument()
    await waitFor(() => expect(funnelCalls().map(([, body]) => body)).toEqual([
      { step: 'opened' }, { step: 'service' },
    ]))
  })
})

describe('funnel in the analytics', () => {
  it('shows the steps with their share of the opened page, by source and by day', async () => {
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(async (url) => {
      if (url === '/analytics/booking-funnel') return { data: {
        totals: { opened: 40, service: 20, time: 10, booked: 4 },
        sources: [
          { source: 'instagram', opened: 30, service: 15, time: 8, booked: 3 },
          { source: '', opened: 10, service: 5, time: 2, booked: 1 },
        ],
        days: [{ day: '2030-05-02', opened: 40, service: 20, time: 10, booked: 4 }],
      } }
      throw new Error(`unexpected ${url}`)
    })
    renderWithProviders(<BookingFunnelPanel dateFrom="2030-05-01" dateTo="2030-05-31" />)
    const steps = await screen.findByRole('region', { name: 'Online booking funnel' })
    expect(await within(steps).findByText('40')).toBeInTheDocument()
    expect(within(steps).getByText('10%')).toBeInTheDocument()            // 4 of 40 booked
    const bySource = screen.getByRole('table', { name: 'Funnel by link source' })
    expect(within(bySource).getByText('instagram')).toBeInTheDocument()
    expect(within(bySource).getByText('Direct link')).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Funnel by day' })).toBeInTheDocument()
    expect(api.get).toHaveBeenCalledWith('/analytics/booking-funnel', { params: { date_from: '2030-05-01', date_to: '2030-05-31' } })
  })

  it('says when nobody opened the page yet', async () => {
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockResolvedValue({ data: { totals: { opened: 0, service: 0, time: 0, booked: 0 }, sources: [], days: [] } })
    renderWithProviders(<BookingFunnelPanel dateFrom="2030-05-01" dateTo="2030-05-31" />)
    expect(await screen.findByText('Nobody opened the booking page in these days yet.')).toBeInTheDocument()
  })
})
