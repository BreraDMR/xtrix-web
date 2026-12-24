import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import DayGrid from '../components/calendar/DayGrid'
import VisitDetailsDialog from '../components/calendar/VisitDetailsDialog'
import { calendarDate } from '../components/calendar/timeline'
import { useLocaleStore } from '../store/localeStore'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'
import type { CalendarVisit } from '../components/calendar/DayGrid'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const ZONE = 'Europe/Prague'
const visit = (patch: Partial<CalendarVisit> = {}): CalendarVisit => ({
  id: 5, client_id: 1, client_name: 'Anna Novak', specialist_id: 7, status: 'planned', price: 500,
  service_name: 'Haircut', date_start: '2030-05-06T08:00:00Z', date_end: '2030-05-06T09:00:00Z',
  created_at: '2030-05-01T08:00:00Z', items: [], late_cancel: false, client_confirmed_at: null, ...patch,
} as CalendarVisit)

const open = (value: CalendarVisit) => renderWithProviders(
  <VisitDetailsDialog visit={value} name="Anna Novak" timeZone={ZONE} canManage onClose={vi.fn()} onMoved={vi.fn()} onEdit={vi.fn()} />)

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  useLocaleStore.setState({ locale: 'ru' })
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

// The client confirms by the booking link or a Telegram button; the salon sees whom to call.
describe('whether the client confirmed the visit', () => {
  it('shows when the client confirmed, in the salon zone', () => {
    open(visit({ client_confirmed_at: '2030-05-05T12:05:00Z' }))
    const dialog = within(screen.getByRole('dialog'))
    expect(dialog.getByText('Подтверждение')).toBeInTheDocument()
    expect(dialog.getByText(/Клиент подтвердил/)).toHaveTextContent('14:05')
  })

  it('says a planned visit is not confirmed yet', () => {
    open(visit())
    expect(within(screen.getByRole('dialog')).getByText('Клиент ещё не подтвердил')).toBeInTheDocument()
  })

  it('says nothing about confirmation for a finished visit nobody confirmed', () => {
    open(visit({ status: 'completed' }))
    expect(screen.queryByText('Подтверждение')).not.toBeInTheDocument()
  })

  it('marks a confirmed visit on the day grid by shape and in its label', () => {
    renderWithProviders(<DayGrid day={calendarDate('2030-05-06', ZONE)} timeZone={ZONE} visits={[
      visit({ id: 1, client_confirmed_at: '2030-05-05T12:05:00Z' }),
      visit({ id: 2, date_start: '2030-05-06T10:00:00Z', date_end: '2030-05-06T11:00:00Z' }),
    ]} />)
    const card = (id: number) => document.querySelector(`[data-visit-id="${id}"]`) as HTMLElement
    const mark = (id: number) => card(id).querySelector('[data-status-mark]')?.textContent
    expect(mark(1)).not.toBe(mark(2))
    expect(card(1).getAttribute('aria-label') ?? card(1).textContent).toMatch(/Клиент подтвердил/)
    expect(card(2).getAttribute('aria-label') ?? card(2).textContent).not.toMatch(/подтвердил/)
  })
})

// W40: a planned visit nobody confirmed is a call to make - one press puts it in the user's tasks (R7).
describe('a call task for an unconfirmed visit', () => {
  it('puts a task to call the client on the user, due when the visit starts', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { id: 9 } })
    open(visit())
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Задача: позвонить' }))
    expect(api.post).toHaveBeenCalledWith('/tasks/', {
      title: 'Позвонить: Anna Novak', assignee_id: 1, client_id: 1, due_at: '2030-05-06T08:00:00Z',
    })
    expect(await screen.findByText('Задача добавлена в «Задачи»')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Задача: позвонить' })).not.toBeInTheDocument()
  })

  it('offers no call task once the client confirmed, the visit began or the workspace is read-only', () => {
    const { unmount } = open(visit({ client_confirmed_at: '2030-05-05T12:05:00Z' }))
    expect(screen.queryByRole('button', { name: 'Задача: позвонить' })).not.toBeInTheDocument()
    unmount()
    const again = open(visit({ date_start: '2020-05-06T08:00:00Z', date_end: '2020-05-06T09:00:00Z' }))
    expect(screen.queryByRole('button', { name: 'Задача: позвонить' })).not.toBeInTheDocument()
    again.unmount()
    renderWithProviders(<VisitDetailsDialog visit={visit()} name="Anna Novak" timeZone={ZONE} canManage={false}
      onClose={vi.fn()} onMoved={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.queryByRole('button', { name: 'Задача: позвонить' })).not.toBeInTheDocument()
  })
})
