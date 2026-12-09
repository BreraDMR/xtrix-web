import { useCallback, useEffect, useRef, useState, type TouchEvent as ReactTouchEvent } from 'react'

/**
 * Dragging a visit with a finger (H6). HTML5 drag-and-drop doesn't run on most touch screens,
 * so a long press lifts the card, the finger moves it without scrolling the page, and on release
 * the day grid under the finger gets a TOUCH_DROP event and moves the visit the same way a mouse
 * drop does (preview, then confirm).
 */
export const TOUCH_DROP = 'xtrix:visit-touch-drop'
export const LONG_PRESS_MS = 350
// a finger that moves further than this before the long press is scrolling, not dragging
const SLOP_PX = 10

export interface DragPayload {
  id: number
  grabOffsetMinutes: number
  chainOffsetMinutes: number
}

export interface TouchDrop extends DragPayload {
  clientY: number
}

export interface Lift {
  key: string
  dx: number
  dy: number
}

export function useTouchDrag(enabled: boolean) {
  const [lift, setLift] = useState<Lift | null>(null)
  const stopCurrent = useRef<(() => void) | null>(null)

  useEffect(() => () => stopCurrent.current?.(), [])

  const begin = useCallback((
    key: string,
    event: ReactTouchEvent<HTMLElement>,
    payload: (clientY: number, rect: DOMRect) => DragPayload,
  ) => {
    if (!enabled || event.touches.length !== 1) return
    stopCurrent.current?.()
    const target = event.currentTarget
    const { clientX: x0, clientY: y0 } = event.touches[0]
    let data: DragPayload | null = null
    let last = { x: x0, y: y0 }

    const stop = () => {
      window.clearTimeout(timer)
      document.removeEventListener('touchmove', move)
      document.removeEventListener('touchend', end)
      document.removeEventListener('touchcancel', stop)
      if (stopCurrent.current === stop) stopCurrent.current = null
      setLift(null)
    }
    const move = (moveEvent: TouchEvent) => {
      const touch = moveEvent.touches[0]
      if (!touch) return
      if (!data) {
        if (Math.hypot(touch.clientX - x0, touch.clientY - y0) > SLOP_PX) stop()
        return
      }
      // the lifted card moves, the page doesn't
      moveEvent.preventDefault()
      last = { x: touch.clientX, y: touch.clientY }
      setLift({ key, dx: last.x - x0, dy: last.y - y0 })
    }
    const end = (endEvent: TouchEvent) => {
      if (data) {
        // no click (and no visit dialog) after a drag
        if (endEvent.cancelable) endEvent.preventDefault()
        const touch = endEvent.changedTouches[0]
        const x = touch?.clientX ?? last.x
        const y = touch?.clientY ?? last.y
        const grid = document.elementFromPoint?.(x, y)?.closest('[data-calendar-grid]')
        grid?.dispatchEvent(new CustomEvent<TouchDrop>(TOUCH_DROP, { detail: { ...data, clientY: y } }))
      }
      stop()
    }
    const timer = window.setTimeout(() => {
      data = payload(y0, target.getBoundingClientRect())
      setLift({ key, dx: 0, dy: 0 })
      navigator.vibrate?.(10)
    }, LONG_PRESS_MS)

    document.addEventListener('touchmove', move, { passive: false })
    document.addEventListener('touchend', end)
    document.addEventListener('touchcancel', stop)
    stopCurrent.current = stop
  }, [enabled])

  return { lift, begin }
}
