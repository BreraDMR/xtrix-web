import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CalendarPage from '../pages/CalendarPage'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'
import { useLocaleStore } from '../store/localeStore'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))
vi.mock('../hooks/useMyBusiness', () => ({ useMyBusiness: () => ({ data: { timezone: 'UTC' } }) }))
vi.mock('../components/calendar/StaffColumns', () => ({ default: () => <div>day grid</div> }))

const NOW = new Date('2026-10-15T10:00:00Z')

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(NOW)
  vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation((url) => Promise.resolve({ data:
    url === '/visits/' ? { items: [], page: 1, per_page: 100, pages: 0, total: 0 }
      : url === '/visits/day-counts' ? [{ day: '2026-10-15', count: 3 }, { day: '2026-10-20', count: 1 }]
        : url === '/employees/' ? [{ employee_user_id: 12, employee_user: { full_name: 'Anna Master' } }]
          : url === '/onboarding/me' ? { dismissed_hints: ['calendar'] } : [] }))
})
afterEach(() => { vi.useRealTimers() })

const countCalls = () => vi.mocked(api.get).mock.calls
  .filter(([url]) => url === '/visits/day-counts')
  .map(([, config]) => config?.params as { date_from: string; date_to: string; specialist_id?: number })

async function openMonth() {
  renderWithProviders(<CalendarPage />)
  await screen.findByText('day grid')
  vi.mocked(api.get).mockClear()
  await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Calendar view' }), 'month')
}

it('shows how many visits each day has, from one small request for the six visible weeks', async () => {
  await openMonth()
  expect(await screen.findByRole('button', { name: '15 October 2026: 3 visits' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: '20 October 2026: 1 visit' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: '16 October 2026: no visits' })).toBeInTheDocument()
  expect(countCalls()).toEqual([{ date_from: '2026-09-28T00:00:00.000Z', date_to: '2026-11-09T00:00:00.000Z' }])
  // no visit rows for the month: a salon with hundreds of masters would wait for thousands of them
  expect(vi.mocked(api.get).mock.calls.filter(([url, config]) => url === '/visits/'
    && (config?.params as { per_page?: number } | undefined)?.per_page !== 1)).toEqual([])
})

it('filters by a specialist', async () => {
  await openMonth()
  await screen.findByRole('button', { name: '15 October 2026: 3 visits' })
  await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Specialist' }), 'Anna Master')
  await waitFor(() => expect(countCalls().at(-1)).toEqual({
    date_from: '2026-09-28T00:00:00.000Z', date_to: '2026-11-09T00:00:00.000Z', specialist_id: 12,
  }))
})

it('moves by months and opens a day in the day view', async () => {
  await openMonth()
  await screen.findByRole('button', { name: '15 October 2026: 3 visits' })
  await userEvent.click(screen.getByRole('button', { name: 'Next' }))
  await waitFor(() => expect(countCalls().at(-1)).toEqual({ date_from: '2026-10-26T00:00:00.000Z', date_to: '2026-12-07T00:00:00.000Z' }))
  await userEvent.click(screen.getByRole('button', { name: 'Previous' }))
  await userEvent.click(await screen.findByRole('button', { name: '20 October 2026: 1 visit' }))
  expect(await screen.findByText('day grid')).toBeInTheDocument()
  expect(screen.getByRole('combobox', { name: 'Calendar view' })).toHaveValue('day')
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/visits/', expect.objectContaining({
    params: expect.objectContaining({ date_from: '2026-10-20T00:00:00.000Z' }),
  })))
})

it('says the count in Russian with the right plural', async () => {
  await openMonth()
  act(() => useLocaleStore.setState({ locale: 'ru' }))
  expect(await screen.findByRole('button', { name: '15 октября 2026: 3 визита' })).toBeInTheDocument()
})
