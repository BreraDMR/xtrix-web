import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import StaffLoadPanel from '../components/analytics/StaffLoadPanel'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn() } }))

const zeros = (n: number, key: string) => Array.from({ length: n }, (_, i) => ({ [key]: i, available_minutes: 0, booked_minutes: 0 }))
const report = {
  date_from: '2026-12-01', date_to: '2026-12-21', timezone: 'Europe/Prague',
  masters: [
    { specialist_id: 7, name: 'Eva Staff', available_minutes: 420, booked_minutes: 90, outside_minutes: 0, load_percent: 21.4,
      by_weekday: zeros(7, 'weekday').map(d => d.weekday === 0 ? { ...d, available_minutes: 420, booked_minutes: 90 } : d),
      by_hour: zeros(24, 'hour').map(h => h.hour === 9 ? { ...h, available_minutes: 60, booked_minutes: 60 } : h) },
    { specialist_id: 1, name: 'Olga Owner', available_minutes: 0, booked_minutes: 0, outside_minutes: 30, load_percent: null,
      by_weekday: zeros(7, 'weekday'), by_hour: zeros(24, 'hour') },
  ],
}

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockResolvedValue({ data: report })
})

describe('staff load (R10)', () => {
  it('shows each master’s booked share and keeps the period within 92 days', async () => {
    renderWithProviders(<StaffLoadPanel dateFrom="2026-08-01" dateTo="2026-12-21" />)
    const table = await screen.findByRole('table', { name: 'Staff load' })
    const eva = within(table).getByText('Eva Staff').closest('tr')!
    expect(within(eva).getByText('21.4%')).toBeInTheDocument()
    expect(within(eva).getByText('7 h')).toBeInTheDocument()
    const olga = within(table).getByText('Olga Owner').closest('tr')!
    expect(within(olga).getByText('—')).toBeInTheDocument()
    expect(within(olga).getByText('0.5 h')).toBeInTheDocument()
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/analytics/staff-load',
      { params: { date_from: '2026-09-20', date_to: '2026-12-21' } }))
    expect(screen.getByText(/last 92 days/)).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Load by weekday' })).toBeInTheDocument()
  })
})
