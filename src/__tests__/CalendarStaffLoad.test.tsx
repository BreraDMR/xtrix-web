import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import CalendarPage from '../pages/CalendarPage'
import api from '../api/client'
import type { operations } from '../api/schema'
import type { Schema } from '../api/types'
import type { StaffScheduleData } from '../components/calendar/schedule'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))
vi.mock('../hooks/useMyBusiness', () => ({ useMyBusiness: () => ({ data: { timezone: 'UTC' } }) }))
vi.mock('../components/calendar/StaffColumns', () => ({
  default: ({ staff, schedules }: { staff: unknown[]; schedules?: ReadonlyMap<number, StaffScheduleData> }) => (
    <div>
      <span>{`${staff.length} columns`}</span>
      <span>{`${[...(schedules?.values() ?? [])].filter((data) => data.complete).length} schedules`}</span>
    </div>
  ),
}))

// a salon bigger than one page of employees
const EMPLOYEES = 130
const employeeIds = Array.from({ length: EMPLOYEES }, (_, index) => 100 + index)

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation((url, config) => {
    const params = (config?.params ?? {}) as Record<string, unknown>
    if (url === '/employees/') {
      const page = Number(params.page ?? 1)
      const perPage = Number(params.per_page ?? 20)
      return Promise.resolve({ data: employeeIds.slice((page - 1) * perPage, page * perPage)
        .map((id) => ({ id: id + 1000, employee_user_id: id, employee_user: { full_name: `Master ${id}` } })) })
    }
    if (url === '/schedules/calendar') {
      const query = params as unknown as operations['calendar_schedules_schedules_calendar_get']['parameters']['query']
      const data: Schema<'SpecialistScheduleOut'>[] = query.specialist_id
        .map((id) => ({ specialist_id: id, work: [], blocks: [], exceptions: [] }))
      return Promise.resolve({ data })
    }
    if (url === '/visits/') {
      return Promise.resolve({ data: { items: [], page: 1, per_page: 100, pages: 0, total: 0 } })
    }
    return Promise.reject(new Error(`unexpected ${url}`))
  })
})

const callsTo = (url: string) => vi.mocked(api.get).mock.calls.filter(([called]) => called === url)

it('shows every master of a big salon, not just the first page of employees', async () => {
  renderWithProviders(<CalendarPage />)
  expect(await screen.findByText(`${EMPLOYEES + 1} columns`)).toBeInTheDocument()
})

it('reads the schedules of the whole day in a few calls, not three per master', async () => {
  renderWithProviders(<CalendarPage />)
  expect(await screen.findByText(`${EMPLOYEES + 1} schedules`)).toBeInTheDocument()
  await waitFor(() => expect(callsTo('/schedules/calendar').length).toBeGreaterThan(0))
  expect(callsTo('/schedules/calendar').length).toBeLessThanOrEqual(2)
  for (const [, config] of callsTo('/schedules/calendar')) {
    expect(config?.params).toEqual(expect.objectContaining({ date_from: expect.any(String), date_to: expect.any(String) }))
  }
  expect(callsTo('/schedules/work')).toHaveLength(0)
  expect(callsTo('/schedules/blocks')).toHaveLength(0)
  expect(callsTo('/schedules/exceptions')).toHaveLength(0)
})
