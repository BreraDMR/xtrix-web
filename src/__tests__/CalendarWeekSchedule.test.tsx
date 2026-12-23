import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, screen, waitFor } from '@testing-library/react'
import CalendarPage from '../pages/CalendarPage'
import api from '../api/client'
import type { Schema, VisitOut } from '../api/types'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))
vi.mock('../hooks/useMyBusiness', () => ({ useMyBusiness: () => ({ data: { timezone: 'UTC' } }) }))
vi.mock('../hooks/useBusinessCurrency', () => ({ useBusinessCurrency: () => 'EUR' }))

const pad = (value: number) => String(value).padStart(2, '0')
const keyOf = (date: Date) => `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`
const today = keyOf(new Date())
const monday = (() => {
  const date = new Date(`${today}T12:00:00Z`)
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7))
  return keyOf(date)
})()
const sunday = (() => {
  const date = new Date(`${monday}T12:00:00Z`)
  date.setUTCDate(date.getUTCDate() + 6)
  return keyOf(date)
})()

const visit = (id: number, specialist: number, client: string, from: string, to: string, extra: Partial<VisitOut> = {}): VisitOut => ({
  id,
  late_cancel: false,
  client_id: id,
  client_name: client,
  specialist_id: specialist,
  date_start: `${today}T${from}:00Z`,
  date_end: `${today}T${to}:00Z`,
  created_at: `${today}T08:00:00Z`,
  price: 10,
  status: 'planned',
  service_name: 'Haircut',
  ...extra,
} as VisitOut)

const VISITS: VisitOut[] = [
  visit(1, 101, 'Anna Alfa', '10:00', '11:00'),
  visit(2, 102, 'Bara Beta', '10:00', '11:00'),
  // a chain led by 102 whose second step is 101's
  visit(3, 102, 'Cyril Chain', '13:00', '14:00', {
    items: [
      { id: 31, position: 1, service_id: 1, service_name: 'Wash', specialist_id: 102,
        date_start: `${today}T13:00:00Z`, date_end: `${today}T13:30:00Z`, duration_minutes: 30, parallel: false, price: 5 },
      { id: 32, position: 2, service_id: 2, service_name: 'Colour', specialist_id: 101,
        date_start: `${today}T13:30:00Z`, date_end: `${today}T14:00:00Z`, duration_minutes: 30, parallel: false, price: 5 },
    ],
  } as Partial<VisitOut>),
]

let schedulesFail = false

const schedule = (id: number): Schema<'SpecialistScheduleOut'> => ({
  specialist_id: id,
  work: Array.from({ length: 7 }, (_, weekday) => ({
    id: id * 10 + weekday, specialist_id: id, weekday, start_time: '09:00:00', end_time: '17:00:00',
  })),
  blocks: [{ id: 9, specialist_id: id, start: `${today}T12:00:00Z`, end: `${today}T12:30:00Z`, reason: 'Lunch' }],
  exceptions: [],
} as unknown as Schema<'SpecialistScheduleOut'>)

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); schedulesFail = false
  signIn({ id: 1, role: 'business_owner', full_name: 'Owner' })
  vi.mocked(api.get).mockImplementation((url, config) => {
    const params = (config?.params ?? {}) as Record<string, unknown>
    if (url === '/employees/') {
      return Promise.resolve({ data: [
        { id: 11, employee_user_id: 101, employee_user: { full_name: 'Master One' } },
        { id: 12, employee_user_id: 102, employee_user: { full_name: 'Master Two' } },
      ] })
    }
    if (url === '/schedules/calendar') {
      if (schedulesFail) return Promise.reject(new Error('down'))
      return Promise.resolve({ data: (params.specialist_id as number[]).map(schedule) })
    }
    if (url === '/visits/') {
      return Promise.resolve({ data: { items: VISITS, page: 1, per_page: 100, pages: 1, total: VISITS.length } })
    }
    if (url === '/visits/day-counts') return Promise.resolve({ data: [] })
    return Promise.reject(new Error(`unexpected ${url}`))
  })
})

const callsTo = (url: string) => vi.mocked(api.get).mock.calls.filter(([called]) => called === url)

async function openWeek() {
  renderWithProviders(<CalendarPage />)
  fireEvent.change(screen.getByLabelText('Calendar view'), { target: { value: 'week' } })
  await screen.findAllByText(/Anna Alfa/)
}

it('shows every master on the week and reads no schedule until one master is chosen', async () => {
  await openWeek()
  expect(screen.getAllByText(/Bara Beta/).length).toBeGreaterThan(0)
  expect(screen.getByRole('combobox', { name: 'Specialist' })).toHaveValue('')
  expect(screen.queryAllByTitle('Free')).toHaveLength(0)
  expect(callsTo('/schedules/calendar')).toHaveLength(0)
})

it('a chosen master gets their own visits, chain steps and working hours for the whole week in one call', async () => {
  await openWeek()
  fireEvent.change(await screen.findByRole('combobox', { name: 'Specialist' }), { target: { value: '101' } })

  await waitFor(() => expect(screen.getAllByTitle('Free').length).toBeGreaterThan(0))
  expect(screen.getAllByText(/Anna Alfa/).length).toBeGreaterThan(0)
  expect(screen.getAllByText(/Cyril Chain/).length).toBeGreaterThan(0)
  expect(screen.queryByText(/Bara Beta/)).not.toBeInTheDocument()
  expect(screen.getAllByText('Lunch').length).toBeGreaterThan(0)

  const calls = callsTo('/schedules/calendar')
  expect(calls).toHaveLength(1)
  expect(calls[0][1]?.params).toEqual(expect.objectContaining({ specialist_id: [101], date_from: monday, date_to: sunday }))
})

it('keeps the chosen master when the view moves to the month', async () => {
  await openWeek()
  fireEvent.change(await screen.findByRole('combobox', { name: 'Specialist' }), { target: { value: '102' } })
  fireEvent.change(screen.getByLabelText('Calendar view'), { target: { value: 'month' } })
  await waitFor(() => expect(callsTo('/visits/day-counts').length).toBeGreaterThan(0))
  expect(callsTo('/visits/day-counts').at(-1)?.[1]?.params).toEqual(expect.objectContaining({ specialist_id: 102 }))
})

it('a master sees their own working hours on their week', async () => {
  signIn({ id: 101, role: 'employee', full_name: 'Master One' })
  await openWeek()
  await waitFor(() => expect(screen.getAllByTitle('Free').length).toBeGreaterThan(0))
  expect(screen.queryByRole('combobox', { name: 'Specialist' })).not.toBeInTheDocument()
  // the day view read today's hours first; the week asks for all seven days
  expect(callsTo('/schedules/calendar').at(-1)?.[1]?.params).toEqual(expect.objectContaining({ specialist_id: [101], date_from: monday, date_to: sunday }))
  expect(callsTo('/employees/')).toHaveLength(0)
})

it('an unreadable schedule shades nothing and still shows the visits', async () => {
  schedulesFail = true
  await openWeek()
  fireEvent.change(await screen.findByRole('combobox', { name: 'Specialist' }), { target: { value: '101' } })
  await waitFor(() => expect(callsTo('/schedules/calendar').length).toBeGreaterThan(0))
  expect(screen.getAllByText(/Anna Alfa/).length).toBeGreaterThan(0)
  expect(screen.queryAllByTitle('Free')).toHaveLength(0)
})
