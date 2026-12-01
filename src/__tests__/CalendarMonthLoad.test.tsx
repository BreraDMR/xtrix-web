import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CalendarPage from '../pages/CalendarPage'
import SimpleCalendar from '../components/SimpleCalendar'
import api from '../api/client'
import type { VisitOut } from '../api/types'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))
vi.mock('../hooks/useMyBusiness', () => ({ useMyBusiness: () => ({ data: { timezone: 'UTC' } }) }))
vi.mock('../components/calendar/StaffColumns', () => ({ default: () => <div>day grid</div> }))

const NOW = new Date('2026-10-15T10:00:00Z')
const DAY = 86_400_000

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(NOW)
  vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'specialist' })
  vi.mocked(api.get).mockImplementation((url) => Promise.resolve({ data: url === '/visits/'
    ? { items: [], page: 1, per_page: 100, pages: 0, total: 0 }
    : url === '/onboarding/me' ? { dismissed_hints: ['calendar'] } : [] }))
})
afterEach(() => { vi.useRealTimers() })

const visitRanges = () => vi.mocked(api.get).mock.calls
  .filter(([url]) => url === '/visits/')
  .map(([, config]) => config?.params as { date_from?: string; date_to?: string; per_page?: number })
  .filter((params) => params.per_page !== 1)

async function open(view: 'simple' | 'advanced') {
  renderWithProviders(<CalendarPage />)
  await screen.findByText('day grid')
  vi.mocked(api.get).mockClear()
  await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Calendar view' }), view)
  await waitFor(() => expect(visitRanges().length).toBeGreaterThan(0))
}

it.each(['simple', 'advanced'] as const)('the %s month view reads the visible month, not the whole history', async (view) => {
  await open(view)
  for (const params of visitRanges()) {
    expect(params.date_from).toBeTruthy()
    expect(params.date_to).toBeTruthy()
    const from = new Date(params.date_from!).getTime()
    const to = new Date(params.date_to!).getTime()
    expect(from).toBeLessThanOrEqual(new Date('2026-10-01T00:00:00Z').getTime())
    expect(to).toBeGreaterThanOrEqual(new Date('2026-11-01T00:00:00Z').getTime())
    // a month grid is six weeks at most; a week of margin, but nowhere near a year of history
    expect(to - from).toBeLessThanOrEqual(60 * DAY)
  }
})

it('the grid view reads the next month when it moves there', async () => {
  await open('advanced')
  vi.mocked(api.get).mockClear()
  await userEvent.click(screen.getByRole('button', { name: /Next/ }))
  await waitFor(() => expect(visitRanges().some((params) =>
    new Date(params.date_to!).getTime() >= new Date('2026-12-01T00:00:00Z').getTime())).toBe(true))
})

it("the month breakdown counts only the month's visits", () => {
  const visit = (id: number, date_start: string, status: VisitOut['status']): VisitOut => ({
    id, client_id: id, late_cancel: false, specialist_id: 7, date_start, created_at: date_start, status, items: [],
  })
  renderWithProviders(<SimpleCalendar onRefresh={() => {}} visits={[
    visit(1, '2026-10-10T09:00:00Z', 'completed'),
    visit(2, '2026-09-28T09:00:00Z', 'completed'),
    visit(3, '2026-11-02T09:00:00Z', 'planned'),
  ]} />)
  const breakdown = screen.getByText('This month breakdown').parentElement!
  expect(within(within(breakdown).getByText('Completed').parentElement!).getByText('1')).toBeInTheDocument()
  expect(within(within(breakdown).getByText('Planned').parentElement!).getByText('0')).toBeInTheDocument()
})
