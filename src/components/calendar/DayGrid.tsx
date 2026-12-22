import { Fragment, useEffect, useMemo, useRef, useState, type DragEvent, type MouseEvent as ReactMouseEvent, type TouchEvent as ReactTouchEvent } from 'react'
import { format, parseISO } from 'date-fns'
import { cs, enUS, ru } from 'date-fns/locale'
import { useTranslation } from '../../hooks/useTranslation'
import { useLabels } from '../../i18n/labels'
import { useLocaleStore } from '../../store/localeStore'
import { useBusinessCurrency } from '../../hooks/useBusinessCurrency'
import { formatCurrency } from '../../utils/currency'
import { zonedDayKey } from '../../utils/dates'
import { dayTimeline, timelineIso, timelineLabel } from './timeline'
import type { DayOverlay, MinuteInterval } from './schedule'
import type { CalendarEvent } from './chain'
import { CONFIRMED_MARK, VISIT_STATUS_MARK, confirmedByClient } from '../../utils/statusPill'
import { TOUCH_DROP, useTouchDrag, type DragPayload, type TouchDrop } from './touchDrag'

export type { CalendarVisit } from './chain'

// why a stretched visit was not taken: it runs into a visit or block of the same master, or past the working hours
export type ResizeProblem = 'overlap' | 'after_hours'
export type ResizeVisitHandler = (visitId: number, dayKey: string, endMin: number, problem?: ResizeProblem) => void

export interface MovePreview {
  dayKey: string
  startMin: number
  endMin: number
  label: string
}

interface DayGridProps {
  day: Date
  visits: CalendarEvent[]
  timeZone?: string
  clientNames?: ReadonlyMap<number, string>
  onSelectVisit?: (visit: CalendarEvent) => void
  overlay?: DayOverlay
  preview?: MovePreview
  onDropVisit?: (visitId: number, dayKey: string, startMin: number) => void
  onResizeVisit?: ResizeVisitHandler
  hourHeight?: number
  className?: string
  showHeader?: boolean
  showAxis?: boolean
  contained?: boolean
}

interface DayEvent {
  visit: CalendarEvent
  startMin: number
  endMin: number
  labelStart: string
  labelEnd: string
  lane: number
  lanes: number
}

const DEFAULT_HOUR_HEIGHT = 64
const FALLBACK_MINUTES = 60
const DRAG_MIME = 'application/x-xtrix-visit'

function rangeForDay(visit: CalendarEvent, dayKey: string, timeZone: string) {
  const start = Date.parse(visit.date_start)
  if (!Number.isFinite(start)) return null
  let end = visit.date_end ? Date.parse(visit.date_end) : NaN
  if (!Number.isFinite(end) || end <= start) end = start + FALLBACK_MINUTES * 60_000
  const day = dayTimeline(dayKey, timeZone)
  const clippedStart = Math.max(start, day.start)
  const clippedEnd = Math.min(end, day.end)
  if (clippedEnd <= clippedStart) return null
  return {
    startMin: (clippedStart - day.start) / 60_000,
    endMin: (clippedEnd - day.start) / 60_000,
    labelStart: timelineLabel(new Date(start).toISOString(), timeZone, day.minutes !== 1440),
    labelEnd: timelineLabel(new Date(end).toISOString(), timeZone, day.minutes !== 1440),
  }
}

const MIN_CARD_HEIGHT = 30
// a stretched visit snaps to this many minutes and is never shorter
const RESIZE_STEP = 5

// overlapping events get side-by-side lanes inside a connected cluster. A card never gets
// shorter than MIN_CARD_HEIGHT, so lanes are packed by how tall the card is drawn, not by
// the visit itself - otherwise two 15-minute visits in a row land on top of each other.
function layoutDay(visits: CalendarEvent[], dayKey: string, timeZone: string, minMinutes = 0): DayEvent[] {
  const ranges: Omit<DayEvent, 'lane' | 'lanes'>[] = []
  for (const visit of visits) {
    const range = rangeForDay(visit, dayKey, timeZone)
    if (range) ranges.push({ visit, ...range })
  }
  ranges.sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin)

  const laidOut: DayEvent[] = []
  let cluster: DayEvent[] = []
  let laneEnds: number[] = []
  let clusterEnd = 0

  const flush = () => {
    const lanes = Math.max(1, ...cluster.map((event) => event.lane + 1))
    for (const event of cluster) event.lanes = lanes
    laidOut.push(...cluster)
    cluster = []
    laneEnds = []
    clusterEnd = 0
  }

  for (const range of ranges) {
    const drawnEnd = Math.max(range.endMin, range.startMin + minMinutes)
    if (cluster.length > 0 && range.startMin >= clusterEnd) flush()
    let lane = laneEnds.findIndex((end) => end <= range.startMin)
    if (lane === -1) {
      lane = laneEnds.length
      laneEnds.push(drawnEnd)
    } else {
      laneEnds[lane] = drawnEnd
    }
    cluster.push({ ...range, lane, lanes: 1 })
    clusterEnd = Math.max(clusterEnd, drawnEnd)
  }
  if (cluster.length > 0) flush()
  return laidOut
}

// soft tint with a coloured edge, matching the public preview (see .x-ev in theme.css)
const STATUS_CLASS: Record<string, string> = {
  planned: 'x-ev x-ev-planned',
  in_progress: 'x-ev x-ev-in_progress',
  completed: 'x-ev x-ev-completed',
  cancelled: 'x-ev x-ev-cancelled',
  no_show: 'x-ev x-ev-no_show',
}

const statusClass = (status?: string | null): string => STATUS_CLASS[status ?? ''] ?? STATUS_CLASS.planned


// ticks once a minute, enough for the "now" line
function useNow(): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(timer)
  }, [])
  return now
}

const overlayStyle = (interval: MinuteInterval, hourHeight: number) => ({
  top: (interval.start / 60) * hourHeight,
  height: ((interval.end - interval.start) / 60) * hourHeight,
})

export function HourAxis({ hourHeight = DEFAULT_HOUR_HEIGHT, dayKey, timeZone }: {
  hourHeight?: number; dayKey?: string; timeZone?: string
}) {
  const minutes = dayKey && timeZone ? dayTimeline(dayKey, timeZone).minutes : 1440
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      {Array.from({ length: minutes / 60 }, (_, hour) => (
        <span
          key={hour}
          className={`absolute right-2 text-[11px] tabular-nums text-[var(--workspace-muted)] ${
            hour === 0 ? '' : '-translate-y-1/2'
          }`}
          style={{ top: hour * hourHeight + (hour === 0 ? 2 : 0) }}
        >
          {dayKey && timeZone ? timelineLabel(timelineIso(dayKey, hour * 60, timeZone), timeZone, minutes !== 1440) : `${String(hour).padStart(2, '0')}:00`}
        </span>
      ))}
    </div>
  )
}

export default function DayGrid({
  day,
  visits,
  timeZone,
  clientNames,
  onSelectVisit,
  overlay,
  preview,
  onDropVisit,
  onResizeVisit,
  hourHeight = DEFAULT_HOUR_HEIGHT,
  className = '',
  showHeader = true,
  showAxis = true,
  contained = true,
}: DayGridProps) {
  const { t } = useTranslation()
  const locale = useLocaleStore((state) => state.locale)
  const { visitStatus } = useLabels()
  const currency = useBusinessCurrency()

  const zone = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone
  const dayKey = zonedDayKey(day, zone)
  const timeline = dayTimeline(dayKey, zone)
  const dateLocale = locale === 'ru' ? ru : locale === 'cs' ? cs : enUS
  const title = format(parseISO(dayKey), locale === 'cs' ? 'EEEE d. MMMM' : 'EEEE, d MMMM', { locale: dateLocale })
  const now = useNow()
  const nowTop = now >= timeline.start && now < timeline.end
    ? ((now - timeline.start) / 3_600_000) * hourHeight
    : null
  const events = useMemo(
    () => layoutDay(visits, dayKey, zone, (MIN_CARD_HEIGHT / hourHeight) * 60),
    [visits, dayKey, zone, hourHeight],
  )

  const previewStyle = preview && preview.dayKey === dayKey
    ? {
        top: (Math.max(0, preview.startMin) / 60) * hourHeight,
        height: Math.max(((Math.min(timeline.minutes, preview.endMin) - Math.max(0, preview.startMin)) / 60) * hourHeight, 30),
      }
    : null

  const dragPayload = (visit: CalendarEvent, startMin: number, endMin: number, clientY: number, rect: DOMRect): DragPayload => ({
    id: visit.id,
    grabOffsetMinutes: Math.max(0, Math.min(((clientY - rect.top) / hourHeight) * 60, endMin - startMin)),
    chainOffsetMinutes: (visit.segment?.offsetMinutes ?? 0)
      + Math.max(0, (timeline.start - Date.parse(visit.date_start)) / 60_000),
  })

  const handleDragStart = (visit: CalendarEvent, startMin: number, endMin: number) =>
    (dragEvent: DragEvent<HTMLElement>) => {
      if (!onDropVisit) return
      const rect = dragEvent.currentTarget.getBoundingClientRect()
      dragEvent.dataTransfer.setData(DRAG_MIME, JSON.stringify(dragPayload(visit, startMin, endMin, dragEvent.clientY, rect)))
      dragEvent.dataTransfer.effectAllowed = 'move'
    }

  // a finger drag (H6) ends here as a TOUCH_DROP event on the grid under the finger
  const { lift, begin: beginTouchDrag } = useTouchDrag(Boolean(onDropVisit))
  const gridRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const grid = gridRef.current
    if (!grid || !onDropVisit) return
    const handleTouchDrop = (event: Event) => {
      const detail = (event as CustomEvent<TouchDrop>).detail
      if (!detail || typeof detail.id !== 'number') return
      const rect = grid.getBoundingClientRect()
      onDropVisit(detail.id, dayKey, ((detail.clientY - rect.top) / hourHeight) * 60 - detail.grabOffsetMinutes - detail.chainOffsetMinutes)
    }
    grid.addEventListener(TOUCH_DROP, handleTouchDrop)
    return () => grid.removeEventListener(TOUCH_DROP, handleTouchDrop)
  }, [onDropVisit, dayKey, hourHeight])

  const handleDrop = (dropEvent: DragEvent<HTMLDivElement>) => {
    if (!onDropVisit) return
    const raw = dropEvent.dataTransfer.getData(DRAG_MIME)
    if (!raw) return
    let payload: { id?: unknown; grabOffsetMinutes?: unknown; chainOffsetMinutes?: unknown }
    try {
      payload = JSON.parse(raw)
    } catch {
      return
    }
    if (typeof payload.id !== 'number') return
    dropEvent.preventDefault()
    const grabOffset = typeof payload.grabOffsetMinutes === 'number' ? payload.grabOffsetMinutes : 0
    const chainOffset = typeof payload.chainOffsetMinutes === 'number' ? payload.chainOffsetMinutes : 0
    const rect = dropEvent.currentTarget.getBoundingClientRect()
    const startMin = ((dropEvent.clientY - rect.top) / hourHeight) * 60 - grabOffset - chainOffset
    onDropVisit(payload.id, dayKey, startMin)
  }

  // W3: the bottom edge of a card stretches the visit - mouse and finger through pointer events, or the keyboard.
  // Nothing is saved here: the page shows the new time and saves it only after a confirm, like a move.
  const [resizing, setResizing] = useState<{ key: string; endMin: number } | null>(null)
  const resizeDrag = useRef<{ key: string; pointerId: number; startY: number; baseEnd: number; endMin: number } | null>(null)
  const snapEnd = (event: DayEvent, endMin: number) =>
    Math.min(timeline.minutes, Math.max(event.startMin + RESIZE_STEP, Math.round(endMin / RESIZE_STEP) * RESIZE_STEP))
  const resizeProblem = (event: DayEvent, endMin: number): ResizeProblem | undefined => {
    // only the newly covered minutes count: a shorter visit never runs into anything
    if (endMin <= event.endMin) return undefined
    const covers = (interval: { start: number; end: number }) => interval.start < endMin && interval.end > event.endMin
    const clash = events.some((other) => other.visit.id !== event.visit.id
      && other.visit.specialist_id === event.visit.specialist_id
      && other.visit.status !== 'cancelled'
      && covers({ start: other.startMin, end: other.endMin }))
    if (clash || overlay?.blocks.some(covers)) return 'overlap'
    const shift = overlay?.working.find((interval) => interval.start <= event.startMin && event.startMin < interval.end)
    if (shift && endMin > shift.end) return 'after_hours'
    return undefined
  }
  const finishResize = (event: DayEvent, endMin: number) => {
    resizeDrag.current = null
    setResizing(null)
    if (endMin === event.endMin) return
    onResizeVisit?.(event.visit.id, dayKey, endMin, resizeProblem(event, endMin))
  }

  const body = (
    <div className="flex" style={{ height: timeline.minutes / 60 * hourHeight }}>
      {showAxis && (
        <div className="w-14 shrink-0">
          <HourAxis hourHeight={hourHeight} dayKey={dayKey} timeZone={zone} />
        </div>
      )}

      <div
        className={`relative flex-1 ${showAxis ? 'border-l border-[var(--workspace-line)]' : ''}`}
        ref={gridRef}
        data-calendar-grid={dayKey}
        onDragOver={(dragEvent) => {
          if (!onDropVisit) return
          dragEvent.preventDefault()
          dragEvent.dataTransfer.dropEffect = 'move'
        }}
        onDrop={handleDrop}
      >
        {Array.from({ length: timeline.minutes / 60 }, (_, hour) => (
          <div
            key={hour}
            aria-hidden="true"
            className="absolute inset-x-0 border-t border-[var(--workspace-line)]"
            style={{ top: hour * hourHeight }}
          />
        ))}

        {overlay && (
          <div className="pointer-events-none absolute inset-0">
            {overlay.nonWorking.map((interval, index) => (
              <div
                key={`off-${index}`}
                aria-hidden="true"
                className="absolute inset-x-0 bg-gray-100/70 dark:bg-gray-900/40"
                style={overlayStyle(interval, hourHeight)}
              />
            ))}
            {overlay.free.map((interval, index) => (
              <div
                key={`free-${index}`}
                aria-hidden="true"
                className="absolute inset-x-1 rounded-md border border-dashed border-[color-mix(in_srgb,var(--tint-green-ink)_60%,transparent)] bg-[var(--tint-green)]"
                style={overlayStyle(interval, hourHeight)}
                title={t('calendar.free')}
              >
                {interval.end - interval.start >= 30 && (
                  <span className="absolute left-1.5 top-0.5 text-[10px] font-medium text-[var(--tint-green-ink)]">
                    {t('calendar.free')}
                  </span>
                )}
              </div>
            ))}
            {overlay.blocks.map((interval, index) => (
              <div
                key={`block-${index}`}
                className="absolute inset-x-1 overflow-hidden rounded-md border border-gray-300 bg-gray-200/80 px-1.5 py-1 text-[10px] text-gray-700 dark:border-gray-600 dark:bg-gray-700/70 dark:text-gray-200"
                style={overlayStyle(interval, hourHeight)}
                title={interval.label || t('calendar.blocked')}
              >
                <span className="block truncate font-medium">{t('calendar.blocked')}</span>
                {interval.end - interval.start >= 30 && interval.label && (
                  <span className="block truncate opacity-80">{interval.label}</span>
                )}
              </div>
            ))}
          </div>
        )}

        {nowTop !== null && (
          <div
            data-now-line
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 z-[15] border-t-2 border-[var(--workspace-accent)]"
            style={{ top: nowTop }}
          >
            <span className="absolute -left-1 -top-[5px] h-2 w-2 rounded-full bg-[var(--workspace-accent)]" />
          </div>
        )}

        {previewStyle && preview && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1 z-20 overflow-hidden rounded-lg border-2 border-dashed border-[var(--workspace-accent)] bg-white/80 px-1.5 py-1 text-[10px] font-medium text-[var(--workspace-ink)] dark:bg-gray-800/80"
            style={previewStyle}
          >
            <span className="block truncate">{preview.label}</span>
          </div>
        )}

        {events.map((event) => {
              const { visit } = event
              const segment = visit.segment
              const clientName = clientNames?.get(visit.client_id) || visit.client_name
              const serviceName = segment?.serviceName || visit.service_name
              const name = clientName || serviceName || `#${visit.id}`
              const confirmed = confirmedByClient(visit)
              const statusLabel = [visitStatus(visit.status), confirmed ? t('calendar.clientConfirmed') : ''].filter(Boolean).join(' · ')
              const priceLabel = visit.price === null || visit.price === undefined
                ? '—'
                : formatCurrency(visit.price, currency)
              const timeLabel = `${event.labelStart}–${event.labelEnd}`
              const chainPosition = segment?.isChain
                ? segment.position !== null
                  ? t('calendar.chainPosition')
                      .replace('{position}', String(segment.position))
                      .replace('{total}', String(segment.total))
                  : t('calendar.chainServices')
                : null
              const detail = segment?.isChain
                ? [timeLabel, clientName ? serviceName : null].filter(Boolean).join(' · ')
                : `${timeLabel} · ${priceLabel}${statusLabel ? ` · ${statusLabel}` : ''}`
              const title = segment?.isChain
                ? `${name} · ${t('calendar.chain')}: ${serviceName} · ${timeLabel} · ${priceLabel}`
                : `${name} · ${detail}`
              const ariaLabel = [
                t('calendar.visit'),
                name,
                segment?.isChain ? t('calendar.chain') : '',
                chainPosition,
                segment?.isChain ? serviceName : '',
                timeLabel,
                `${t('visits.price')} ${priceLabel}`,
                statusLabel,
              ].filter(Boolean).join(', ')
              const blockKey = segment?.key ?? String(visit.id)
              const stretched = resizing?.key === blockKey ? resizing.endMin : null
              const endMin = stretched ?? event.endMin
              const top = (event.startMin / 60) * hourHeight
              const height = Math.max(((endMin - event.startMin) / 60) * hourHeight, MIN_CARD_HEIGHT)
              const width = 100 / event.lanes
              const lifted = lift?.key === blockKey ? lift : null
              // a chain is changed in the visit form; a visit running over midnight has its edge on another day
              const realEnd = visit.date_end ? (Date.parse(visit.date_end) - timeline.start) / 60_000 : event.endMin
              // a chain (several items) is stretched item by item in the visit form, never here
              const resizable = Boolean(onResizeVisit) && !segment?.isChain && (visit.items?.length ?? 0) <= 1 && !lifted
                && Date.parse(visit.date_start) >= timeline.start && realEnd <= timeline.minutes
              const style = {
                top,
                height,
                left: `calc(${event.lane * width}% + 2px)`,
                width: `calc(${width}% - 4px)`,
                ...(lifted ? { transform: `translate(${lifted.dx}px, ${lifted.dy}px)` } : {}),
              }
              const touchProps = onDropVisit ? {
                'data-lifted': lifted ? 'true' : undefined,
                onTouchStart: (touchEvent: ReactTouchEvent<HTMLElement>) => beginTouchDrag(blockKey, touchEvent,
                  (clientY: number, rect: DOMRect) => dragPayload(visit, event.startMin, event.endMin, clientY, rect)),
                // a long press lifts the card instead of opening the browser menu
                onContextMenu: (menuEvent: ReactMouseEvent) => menuEvent.preventDefault(),
              } : {}
              const blockClass = `absolute ${lifted ? 'pointer-events-none z-40 opacity-90 shadow-lg' : 'z-10'} overflow-hidden${onDropVisit ? ' select-none [-webkit-touch-callout:none]' : ''} px-2 py-1 text-left transition-[filter] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--workspace-accent)] ${statusClass(visit.status)}${segment?.isChain ? ' ring-1 ring-[var(--workspace-accent)]/40' : ''}`
              const content = (
                <>
                  {segment?.isChain && (
                    <span className="absolute right-1 top-1 rounded bg-white/85 px-1 text-[9px] font-semibold leading-4 text-slate-600 dark:bg-gray-900/70 dark:text-gray-200">
                      {segment.position !== null ? `${segment.position}/${segment.total}` : `×${segment.total}`}
                    </span>
                  )}
                  <span
                    className={`block truncate text-[11px] font-semibold leading-tight ${segment?.isChain ? 'pr-6' : ''}`}
                  >
                    <span data-status-mark aria-hidden="true" className="mr-1">
                      {confirmed ? CONFIRMED_MARK : VISIT_STATUS_MARK[visit.status ?? ''] ?? VISIT_STATUS_MARK.planned}
                    </span>
                    {name}
                  </span>
                  <span className="block truncate text-[10px] leading-tight opacity-80">{detail}</span>
                </>
              )
              const duration = endMin - event.startMin
              const handle = resizable ? (
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label={`${t('calendar.resizeTitle')}: ${name}`}
                  aria-orientation="vertical"
                  aria-valuemin={RESIZE_STEP}
                  aria-valuemax={timeline.minutes - event.startMin}
                  aria-valuenow={duration}
                  aria-valuetext={`${duration} ${t('services.min')}`}
                  title={t('calendar.resizeHint')}
                  data-resize-handle={visit.id}
                  className="absolute z-20 flex h-3 cursor-ns-resize touch-none select-none items-center justify-center rounded-b-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--workspace-accent)]"
                  style={{ top: top + height - 8, left: style.left, width: style.width }}
                  onPointerDown={(pointerEvent) => {
                    if (pointerEvent.button > 0) return
                    pointerEvent.preventDefault()
                    pointerEvent.stopPropagation()
                    pointerEvent.currentTarget.setPointerCapture?.(pointerEvent.pointerId)
                    resizeDrag.current = { key: blockKey, pointerId: pointerEvent.pointerId, startY: pointerEvent.clientY,
                      baseEnd: event.endMin, endMin: event.endMin }
                    setResizing({ key: blockKey, endMin: event.endMin })
                  }}
                  onPointerMove={(pointerEvent) => {
                    const drag = resizeDrag.current
                    if (!drag || drag.key !== blockKey || drag.pointerId !== pointerEvent.pointerId) return
                    drag.endMin = snapEnd(event, drag.baseEnd + ((pointerEvent.clientY - drag.startY) / hourHeight) * 60)
                    setResizing({ key: blockKey, endMin: drag.endMin })
                  }}
                  onPointerUp={(pointerEvent) => {
                    const drag = resizeDrag.current
                    if (!drag || drag.key !== blockKey || drag.pointerId !== pointerEvent.pointerId) return
                    finishResize(event, drag.endMin)
                  }}
                  onPointerCancel={() => { resizeDrag.current = null; setResizing(null) }}
                  onKeyDown={(keyEvent) => {
                    if (keyEvent.key === 'ArrowDown' || keyEvent.key === 'ArrowUp') {
                      keyEvent.preventDefault()
                      const step = (keyEvent.shiftKey ? 3 : 1) * RESIZE_STEP * (keyEvent.key === 'ArrowDown' ? 1 : -1)
                      setResizing({ key: blockKey, endMin: snapEnd(event, endMin + step) })
                    } else if (keyEvent.key === 'Enter' && stretched !== null) {
                      keyEvent.preventDefault()
                      finishResize(event, stretched)
                    } else if (keyEvent.key === 'Escape' && stretched !== null) {
                      keyEvent.preventDefault()
                      keyEvent.stopPropagation()
                      setResizing(null)
                    }
                  }}
                  onBlur={() => { if (!resizeDrag.current && stretched !== null) setResizing(null) }}
                >
                  <span aria-hidden="true" className="h-1 w-6 rounded-full bg-current opacity-40" />
                </div>
              ) : null

              if (!onSelectVisit) {
                return (
                  <Fragment key={segment?.key ?? visit.id}>
                  <div
                    data-visit-id={visit.id}
                    data-status={visit.status ?? 'planned'}
                    draggable={Boolean(onDropVisit)}
                    onDragStart={handleDragStart(visit, event.startMin, event.endMin)}
                    {...touchProps}
                    className={blockClass}
                    style={style}
                    title={title}
                    aria-label={ariaLabel}
                  >
                    {content}
                  </div>
                  {handle}
                  </Fragment>
                )
              }
              return (
                <Fragment key={segment?.key ?? visit.id}>
                <button
                  type="button"
                  data-visit-id={visit.id}
                  data-status={visit.status ?? 'planned'}
                  draggable={Boolean(onDropVisit)}
                  onDragStart={handleDragStart(visit, event.startMin, event.endMin)}
                  {...touchProps}
                  onClick={() => onSelectVisit(visit)}
                  className={blockClass}
                  style={style}
                  title={title}
                  aria-label={ariaLabel}
                >
                  {content}
                </button>
                {handle}
                </Fragment>
              )
        })}
      </div>
    </div>
  )

  return (
    <section aria-label={`${t('calendar.daySchedule')} ${title}`} className={className}>
      {showHeader && (
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-[var(--workspace-ink)]">{title}</h3>
          <span className="text-xs text-[var(--workspace-muted)]">
            {events.length === 0 ? t('calendar.noVisits') : t('calendar.daySchedule')}
          </span>
        </div>
      )}
      {contained ? (
        <div className="max-h-[70vh] overflow-y-auto rounded-[22px] border border-[var(--workspace-card-border)] shadow-[var(--workspace-card-shadow)] bg-[var(--workspace-panel)]">
          {body}
        </div>
      ) : (
        body
      )}
    </section>
  )
}
