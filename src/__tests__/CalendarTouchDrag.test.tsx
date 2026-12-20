import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, screen } from '@testing-library/react'
import DayGrid, { type CalendarVisit } from '../components/calendar/DayGrid'
import { renderWithProviders } from '../test/render'

vi.mock('../hooks/useBusinessCurrency', () => ({ useBusinessCurrency: () => 'EUR' }))

const TIME_ZONE = 'Europe/Prague'
const MONDAY = new Date('2030-05-06T12:00:00+02:00')
const TUESDAY = new Date('2030-05-07T12:00:00+02:00')

const visit: CalendarVisit = {
  id: 41,
  late_cancel: false,
  client_id: 7,
  client_name: 'Jana Nováková',
  specialist_id: 10,
  // 10:00-11:00 in Prague, 64 px an hour -> 640 px from the top of the grid
  date_start: '2030-05-06T08:00:00Z',
  date_end: '2030-05-06T09:00:00Z',
  created_at: '2030-05-01T08:00:00Z',
  price: 100,
  status: 'planned',
  service_name: 'Haircut',
}

function box(top: number, left = 0): DOMRect {
  return { top, left, right: left + 400, bottom: top + 1536, width: 400, height: 1536, x: left, y: top, toJSON: () => ({}) } as DOMRect
}

function card() {
  return screen.getByText('Jana Nováková').closest('[data-visit-id]') as HTMLElement
}

function press(target: HTMLElement, x: number, y: number) {
  fireEvent.touchStart(target, { touches: [{ clientX: x, clientY: y }] })
}

function moveTo(x: number, y: number) {
  fireEvent.touchMove(document, { touches: [{ clientX: x, clientY: y }] })
}

function release(x: number, y: number) {
  fireEvent.touchEnd(document, { touches: [], changedTouches: [{ clientX: x, clientY: y }] })
}

describe('dragging a visit with a finger', () => {
  let under: Element | null = null

  beforeEach(() => {
    vi.useFakeTimers()
    under = null
    document.elementFromPoint = vi.fn(() => under)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('moves a visit after a long press, like the mouse does', () => {
    const onDrop = vi.fn()
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onDropVisit={onDrop} />)
    const block = card()
    const grid = block.closest('[data-calendar-grid]') as HTMLElement
    block.getBoundingClientRect = () => box(640)
    grid.getBoundingClientRect = () => box(0)
    under = grid

    // grabbed 16 px (15 minutes) below the top of the card
    press(block, 50, 656)
    act(() => { vi.advanceTimersByTime(400) })
    expect(block).toHaveAttribute('data-lifted', 'true')
    moveTo(50, 800)
    // the card follows the finger
    expect(block.style.transform).toContain('144px')
    release(50, 784)

    expect(onDrop).toHaveBeenCalledTimes(1)
    const [id, dayKey, startMin] = onDrop.mock.calls[0]
    expect(id).toBe(41)
    expect(dayKey).toBe('2030-05-06')
    // finger at 12:15, grabbed 15 minutes into the card -> starts at 12:00
    expect(startMin).toBeCloseTo(735 - 15, 4)
    expect(block).not.toHaveAttribute('data-lifted')
  })

  it('keeps the page scrolling when the finger moves before the long press', () => {
    const onDrop = vi.fn()
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onDropVisit={onDrop} />)
    const block = card()
    const grid = block.closest('[data-calendar-grid]') as HTMLElement
    grid.getBoundingClientRect = () => box(0)
    under = grid

    press(block, 50, 656)
    moveTo(50, 700)
    act(() => { vi.advanceTimersByTime(400) })
    expect(block).not.toHaveAttribute('data-lifted')
    release(50, 784)
    expect(onDrop).not.toHaveBeenCalled()
  })

  it('stops the scroll while a lifted visit is dragged', () => {
    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onDropVisit={vi.fn()} />)
    press(card(), 50, 656)
    act(() => { vi.advanceTimersByTime(400) })
    const move = new TouchEvent('touchmove', { bubbles: true, cancelable: true, touches: [] })
    Object.defineProperty(move, 'touches', { value: [{ clientX: 50, clientY: 700 }] })
    document.dispatchEvent(move)
    expect(move.defaultPrevented).toBe(true)
    release(50, 700)
  })

  it('drops onto the day under the finger', () => {
    const onMonday = vi.fn()
    const onTuesday = vi.fn()
    renderWithProviders(
      <>
        <DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onDropVisit={onMonday} />
        <DayGrid day={TUESDAY} visits={[]} timeZone={TIME_ZONE} onDropVisit={onTuesday} />
      </>,
    )
    const block = card()
    block.getBoundingClientRect = () => box(640)
    const tuesday = document.querySelector('[data-calendar-grid="2030-05-07"]') as HTMLElement
    tuesday.getBoundingClientRect = () => box(0, 400)
    // the finger is over a block of the other day: still that day's grid
    const inside = document.createElement('div')
    tuesday.appendChild(inside)
    under = inside

    press(block, 50, 640)
    act(() => { vi.advanceTimersByTime(400) })
    moveTo(450, 960)
    release(450, 960)

    expect(onMonday).not.toHaveBeenCalled()
    expect(onTuesday).toHaveBeenCalledTimes(1)
    expect(onTuesday.mock.calls[0][1]).toBe('2030-05-07')
    expect(onTuesday.mock.calls[0][2]).toBeCloseTo(900, 4)
  })

  it('does nothing outside the calendar or for someone who can not move visits', () => {
    const onDrop = vi.fn()
    const { unmount } = renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} onDropVisit={onDrop} />)
    press(card(), 50, 656)
    act(() => { vi.advanceTimersByTime(400) })
    under = document.body
    release(50, 2000)
    expect(onDrop).not.toHaveBeenCalled()
    unmount()

    renderWithProviders(<DayGrid day={MONDAY} visits={[visit]} timeZone={TIME_ZONE} />)
    press(card(), 50, 656)
    act(() => { vi.advanceTimersByTime(400) })
    expect(card()).not.toHaveAttribute('data-lifted')
  })
})
