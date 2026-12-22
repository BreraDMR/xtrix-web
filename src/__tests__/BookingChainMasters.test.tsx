import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import api from '../api/client'
import BookingPage from '../pages/booking/BookingPage'
import { renderWithProviders, resetStores, routes } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const START = '2026-11-02T09:00:00Z'

const business = {
  name: 'Relay Salon', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague',
  description: null, address: null, phone: null, email: null,
  deposit_type: 'none', deposit_value: 0, deposit_hold_minutes: 30,
}

const services = [
  { id: 1, name: 'Ladies cut', category: null, duration_minutes: 45, price: 30 },
  { id: 2, name: 'Gel polish', category: null, duration_minutes: 60, price: 25 },
]

const staffByService: Record<number, unknown[]> = {
  1: [{ id: 3, full_name: 'Mia Master', position: null }, { id: 5, full_name: 'Ola Master', position: null }],
  2: [{ id: 5, full_name: 'Ola Master', position: null }, { id: 7, full_name: 'Zoe Nails', position: null }],
}

function renderPage() {
  const table = routes({ '/public/booking/demo': business, '/public/booking/demo/services': services })
  vi.mocked(api.get).mockImplementation(((url: string, config?: { params?: Record<string, unknown> }) => {
    if (url === '/public/booking/demo/staff') {
      return Promise.resolve({ data: staffByService[Number(config?.params?.service_id)] ?? [] })
    }
    if (url.startsWith('/public/booking/demo/chain-slots?')) {
      return Promise.resolve({ data: {
        timezone: 'Europe/Prague',
        days: [{ date: '2026-11-02', slots: [{ start: START, staff_id: 3, staff_ids: [3, 7] }] }],
      } })
    }
    return (table as (u: string, c?: unknown) => Promise<unknown>)(url, config)
  }) as never)
  renderWithProviders(
    <MemoryRouter initialEntries={['/booking/demo']}>
      <Routes>
        <Route path="/booking/:slug" element={<BookingPage />} />
      </Routes>
    </MemoryRouter>,
    { router: false },
  )
}

beforeEach(() => {
  resetStores()
  vi.clearAllMocks()
})

describe('a chain with a master per service', () => {
  it('offers each service its own masters and books them item by item', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: {
      id: 9, start: START, end: '2026-11-02T10:45:00Z', service_name: 'Ladies cut', staff_id: 3,
      staff_name: 'Mia Master', price: 55, currency: 'EUR', status: 'planned', timezone: 'Europe/Prague',
      items: [], payment: null, manage_token: null,
    } })
    renderPage()
    await userEvent.click(await screen.findByRole('button', { name: /Ladies cut/ }))
    await userEvent.click(screen.getByRole('button', { name: /Gel polish/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))

    const cut = await screen.findByRole('combobox', { name: 'Ladies cut' })
    const polish = screen.getByRole('combobox', { name: 'Gel polish' })
    // Ola does both, Mia only the cut, Zoe only the polish: no one master would be offered for the whole chain
    expect(within(cut).getAllByRole('option').map((o) => o.textContent)).toEqual(['Any available master', 'Mia Master', 'Ola Master'])
    expect(within(polish).getAllByRole('option').map((o) => o.textContent)).toEqual(['Any available master', 'Ola Master', 'Zoe Nails'])
    await userEvent.selectOptions(cut, 'Mia Master')
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))

    await userEvent.click(await screen.findByRole('button', { name: /\d{2}:\d{2}/ }))
    const slotsUrl = vi.mocked(api.get).mock.calls.map(([url]) => String(url)).find((url) => url.includes('chain-slots'))
    expect(slotsUrl).toContain('service_ids=1&service_ids=2')
    expect(slotsUrl).toContain('staff_ids=3&staff_ids=0')
    expect(slotsUrl).not.toContain('staff_id=')

    await userEvent.type(screen.getByLabelText(/Name/), 'Nora Guest')
    await userEvent.type(screen.getByLabelText('Email'), 'nora@example.com')
    await userEvent.click(
      screen.getByLabelText(/I agree that the salon may process my details to create and manage this booking/i),
    )
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    // the polish master is only known once the booking lands
    expect(await screen.findByText('Mia Master + Any available master')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Confirm booking' }))
    const body = vi.mocked(api.post).mock.calls.find(([url]) => String(url).endsWith('/bookings'))![1] as Record<string, unknown>
    expect(body.service_ids).toEqual([1, 2])
    expect(body.staff_ids).toEqual([3, null])
    expect(body).not.toHaveProperty('staff_id')
  })
  it('books two services at the same time with two masters', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: {
      id: 9, start: START, end: '2026-11-02T10:00:00Z', service_name: 'Ladies cut', staff_id: 3,
      staff_name: 'Mia Master', price: 55, currency: 'EUR', status: 'planned', timezone: 'Europe/Prague',
      items: [], payment: null, manage_token: null,
    } })
    renderPage()
    await userEvent.click(await screen.findByRole('button', { name: /Ladies cut/ }))
    await userEvent.click(screen.getByRole('button', { name: /Gel polish/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Ladies cut' }), 'Mia Master')
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Gel polish' }), 'Zoe Nails')
    // the first service has nothing to run together with
    expect(screen.queryByRole('checkbox', { name: /Ladies cut/ })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('checkbox', { name: 'At the same time as the previous service: Gel polish' }))
    // 45 and 60 minutes side by side take 60, not 105
    expect(screen.getByText(/^60 min/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))

    await userEvent.click(await screen.findByRole('button', { name: /\d{2}:\d{2}/ }))
    const slotsUrl = vi.mocked(api.get).mock.calls.map(([url]) => String(url)).find((url) => url.includes('chain-slots'))
    expect(slotsUrl).toContain('staff_ids=3&staff_ids=7')
    expect(slotsUrl).toContain('parallel=false&parallel=true')

    await userEvent.type(screen.getByLabelText(/Name/), 'Nora Guest')
    await userEvent.type(screen.getByLabelText('Email'), 'nora@example.com')
    await userEvent.click(
      screen.getByLabelText(/I agree that the salon may process my details to create and manage this booking/i),
    )
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Confirm booking' }))
    const body = vi.mocked(api.post).mock.calls.find(([url]) => String(url).endsWith('/bookings'))![1] as Record<string, unknown>
    expect(body.staff_ids).toEqual([3, 7])
    expect(body.parallel).toEqual([false, true])
  })
})
