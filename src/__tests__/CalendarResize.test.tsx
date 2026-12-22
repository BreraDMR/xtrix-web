import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DayGrid, { type CalendarVisit } from '../components/calendar/DayGrid'
import CalendarPage from '../pages/CalendarPage'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../hooks/useBusinessCurrency', () => ({ useBusinessCurrency: () => 'EUR' }))
vi.mock('../hooks/useMyBusiness', () => ({ useMyBusiness: () => ({ data: { timezone: 'Europe/Prague' } }) }))
vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))
// the page test only needs the grid to report a finished resize
vi.mock('../components/calendar/StaffColumns', () => ({
  default: ({ onResizeVisit }: { onResizeVisit?: (id: number, dayKey: string, endMin: number) => void }) => (
    <button type="button" onClick={() => onResizeVisit?.(41, '2030-05-06', 690)}>stretch to 11:30</button>
  ),
}))

// jsdom has no PointerEvent; a mouse event with a pointer id is enough for the grid
beforeAll(() => {
  if (!('PointerEvent' in window)) {
    class PointerEvent extends MouseEvent {
      pointerId: number
      constructor(type: string, init: PointerEventInit = {}) {
        super(type, init)
        this.pointerId = init.pointerId ?? 1
      }
    }
    Object.assign(window, { PointerEvent })
  }
})

const TIME_ZONE = 'Europe/Prague'
const MONDAY = new Date('2030-05-06T12:00:00+02:00')
const DAY_KEY = '2030-05-06'

// 10:00-11:00 in Prague, 64 px an hour -> the card is 640-704 px from the top of the grid
const visit: CalendarVisit = {
  id: 41,
  late_cancel: false,
  client_id: 7,
  client_name: 'Jana Nováková',
  specialist_id: 10,
  date_start: '2030-05-06T08:00:00Z',
  date_end: '2030-05-06T09:00:00Z',
  created_at: '2030-05-01T08:00:00Z',
  price: 100,
  status: 'planned',
  service_name: 'Haircut',
}

const card = () => screen.getByText('Jana Nováková').closest('[data-visit-id]') as HTMLElement
const handle = () => screen.getByRole('slider', { name: /change the duration.*Jana Nováková/i })

function stretch(by: number) {
  const target = handle()
  fireEvent.pointerDown(target, { pointerId: 1, clientY: 700, button: 0 })
  fireEvent.pointerMove(target, { pointerId: 1, clientY: 700 + by })
  return target
}

describe('stretching a visit in the day grid', () => {
  it('follows the pointer in 5-minute steps and reports the new end on release', () => {
    const onResize = vi.fn()
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onResizeVisit={onResize} />)
    const target = stretch(33)
    // 33 px is 31 minutes, snapped to 30: the card is drawn 90 minutes long while dragging
    expect(card().style.height).toBe('96px')
    fireEvent.pointerUp(target, { pointerId: 1, clientY: 733 })
    expect(onResize).toHaveBeenCalledWith(41, DAY_KEY, 690, undefined)
  })

  it('works with a finger the same way and does not scroll the page under it', () => {
    const onResize = vi.fn()
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onResizeVisit={onResize} />)
    expect(handle()).toHaveClass('touch-none')
    const target = handle()
    fireEvent.pointerDown(target, { pointerId: 3, pointerType: 'touch', clientY: 700 })
    fireEvent.pointerMove(target, { pointerId: 3, pointerType: 'touch', clientY: 684 })
    fireEvent.pointerUp(target, { pointerId: 3, pointerType: 'touch', clientY: 684 })
    expect(onResize).toHaveBeenCalledWith(41, DAY_KEY, 645, undefined)
  })

  it('never makes a visit shorter than 5 minutes', () => {
    const onResize = vi.fn()
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onResizeVisit={onResize} />)
    const target = stretch(-200)
    fireEvent.pointerUp(target, { pointerId: 1 })
    expect(onResize).toHaveBeenCalledWith(41, DAY_KEY, 605, undefined)
  })

  it('refuses to run into the next visit of the same master and draws the card back', () => {
    const onResize = vi.fn()
    const next = { ...visit, id: 42, client_name: 'Petr', date_start: '2030-05-06T09:15:00Z', date_end: '2030-05-06T10:00:00Z' }
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit, next]} timeZone={TIME_ZONE} onResizeVisit={onResize} />)
    const target = stretch(33)
    fireEvent.pointerUp(target, { pointerId: 1 })
    expect(onResize).toHaveBeenCalledWith(41, DAY_KEY, 690, 'overlap')
    expect(card().style.height).toBe('64px')
  })

  it("ignores another master's visit at that time (the week view shows everybody in one column)", () => {
    const onResize = vi.fn()
    const other = { ...visit, id: 43, specialist_id: 11, client_name: 'Eva', date_start: '2030-05-06T09:15:00Z', date_end: '2030-05-06T10:00:00Z' }
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit, other]} timeZone={TIME_ZONE} onResizeVisit={onResize} />)
    fireEvent.pointerUp(stretch(33), { pointerId: 1 })
    expect(onResize).toHaveBeenCalledWith(41, DAY_KEY, 690, undefined)
  })

  it('refuses to end after the working hours and over a block', () => {
    const onResize = vi.fn()
    const overlay = { working: [{ start: 540, end: 675 }], nonWorking: [], blocks: [], free: [] }
    const { rerender } = renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} overlay={overlay} onResizeVisit={onResize} />)
    fireEvent.pointerUp(stretch(33), { pointerId: 1 })
    expect(onResize).toHaveBeenLastCalledWith(41, DAY_KEY, 690, 'after_hours')

    const blocked = { working: [{ start: 540, end: 1080 }], nonWorking: [], blocks: [{ start: 680, end: 720 }], free: [] }
    rerender(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} overlay={blocked} onResizeVisit={onResize} />)
    fireEvent.pointerUp(stretch(33), { pointerId: 1 })
    expect(onResize).toHaveBeenLastCalledWith(41, DAY_KEY, 690, 'overlap')
  })

  it('changes the duration from the keyboard: arrows step, Enter saves, Escape puts it back', async () => {
    const onResize = vi.fn()
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onResizeVisit={onResize} />)
    const target = handle()
    expect(target).toHaveAttribute('aria-valuetext', '60 min')
    target.focus()
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    expect(target).toHaveAttribute('aria-valuetext', '75 min')
    await userEvent.keyboard('{Escape}')
    expect(target).toHaveAttribute('aria-valuetext', '60 min')
    expect(onResize).not.toHaveBeenCalled()
    await userEvent.keyboard('{ArrowUp}{Enter}')
    expect(onResize).toHaveBeenCalledWith(41, DAY_KEY, 655, undefined)
  })

  it('offers no handle on a chain or without the right to move visits', () => {
    const chain = { ...visit, items: [
      { position: 0, service_id: 1, service_name: 'Cut', specialist_id: 10, date_start: '2030-05-06T08:00:00Z', date_end: '2030-05-06T08:30:00Z', duration_minutes: 30, price: 50 },
      { position: 1, service_id: 2, service_name: 'Colour', specialist_id: 10, date_start: '2030-05-06T08:30:00Z', date_end: '2030-05-06T09:00:00Z', duration_minutes: 30, price: 50 },
    ] } as unknown as CalendarVisit
    const { rerender } = renderWithProviders(<DayGrid day={MONDAY} visits={[chain]} timeZone={TIME_ZONE} onResizeVisit={vi.fn()} />)
    expect(screen.queryByRole('slider')).not.toBeInTheDocument()
    rerender(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} />)
    expect(screen.queryByRole('slider')).not.toBeInTheDocument()
  })
})

describe('confirming a new duration on the calendar page', () => {
  beforeEach(() => {
    vi.clearAllMocks(); resetStores(); signIn({ id: 10, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(async (url) => url === '/visits/'
      ? { data: { items: [visit], page: 1, per_page: 100, pages: 1, total: 1 } }
      : { data: [] })
    vi.mocked(api.put).mockResolvedValue({ data: {} })
  })

  it('previews the new end and saves both ends of the visit', async () => {
    renderWithProviders(<CalendarPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'stretch to 11:30' }))
    const region = screen.getByRole('region', { name: 'Change the duration' })
    expect(region).toHaveTextContent('10:00–11:30')
    await userEvent.click(within(region).getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/visits/41', {
      date_start: '2030-05-06T08:00:00.000Z', date_end: '2030-05-06T09:30:00.000Z',
    }))
  })
})
