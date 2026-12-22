import { useMemo } from 'react'
import { format, parseISO } from 'date-fns'
import { cs, enUS, ru } from 'date-fns/locale'
import DayGrid, {
  HourAxis,
  type CalendarVisit,
  type MovePreview,
  type ResizeVisitHandler,
} from './DayGrid'
import { expandVisit, type CalendarEvent } from './chain'
import { zonedDayKey } from '../../utils/dates'
import { dayTimeline } from './timeline'
import { buildDayOverlay, type DayOverlay, type StaffScheduleData } from './schedule'
import { useGridViewport } from './viewport'
import OffscreenHint from './OffscreenHint'
import { useTranslation } from '../../hooks/useTranslation'
import { useLocaleStore } from '../../store/localeStore'

export interface StaffColumn {
  id: number
  name: string
}

interface StaffColumnsProps {
  day: Date
  visits: CalendarVisit[]
  staff: StaffColumn[]
  schedules?: ReadonlyMap<number, StaffScheduleData>
  timeZone?: string
  clientNames?: ReadonlyMap<number, string>
  onSelectVisit?: (visit: CalendarVisit) => void
  preview?: MovePreview
  onDropVisit?: (visitId: number, dayKey: string, startMin: number) => void
  onResizeVisit?: ResizeVisitHandler
  hourHeight?: number
}



// one colour per specialist column, from the Xtrix palette
const STAFF_COLORS = [1, 2, 3, 4, 5, 6].map(index => `var(--chart-${index})`)

export default function StaffColumns({
  day,
  visits,
  staff,
  schedules,
  timeZone,
  clientNames,
  onSelectVisit,
  preview,
  onDropVisit,
  onResizeVisit,
  hourHeight = 64,
}: StaffColumnsProps) {
  const { t } = useTranslation()
  const locale = useLocaleStore((state) => state.locale)
  const zone = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone
  const dayKey = zonedDayKey(day, zone)
  const dateLocale = locale === 'ru' ? ru : locale === 'cs' ? cs : enUS
  const title = format(parseISO(dayKey), locale === 'cs' ? 'EEEE d. MMMM' : 'EEEE, d MMMM', { locale: dateLocale })

  const events = useMemo(() => visits.flatMap(expandVisit), [visits])

  const columns = useMemo(() => {
    const known = new Set(staff.map((member) => member.id))
    const extras: StaffColumn[] = []
    // a visit of a master who is no longer in the staff list still gets a column
    for (const event of events) {
      if (!known.has(event.specialist_id)) {
        known.add(event.specialist_id)
        extras.push({ id: event.specialist_id, name: `#${event.specialist_id}` })
      }
    }
    return [...staff, ...extras]
  }, [staff, events])

  const visitsByStaff = useMemo(() => {
    const grouped = new Map<number, CalendarEvent[]>()
    for (const column of columns) grouped.set(column.id, [])
    for (const event of events) grouped.get(event.specialist_id)?.push(event)
    return grouped
  }, [columns, events])

  const handleSelectVisit = (event: CalendarEvent) => {
    onSelectVisit?.(event.origin ?? event)
  }

  const overlays = useMemo(() => {
    const built = new Map<number, DayOverlay>()
    if (!schedules) return built
    for (const column of columns) {
      const data = schedules.get(column.id)
      // an unreadable SCH must not turn the whole day into a closed one
      if (!data?.complete) continue
      built.set(column.id, buildDayOverlay(dayKey, zone, data, visitsByStaff.get(column.id) ?? []))
    }
    return built
  }, [columns, dayKey, schedules, visitsByStaff, zone])
  const hasSchedule = overlays.size > 0

  // visit spans on the elapsed-time axis of this day; work windows only help choose where to open
  const visitRanges = useMemo(() => {
    const timeline = dayTimeline(dayKey, zone)
    const clamp = (ms: number) => Math.max(0, Math.min(timeline.minutes, (ms - timeline.start) / 60_000))
    return events.map(event => {
      const start = Date.parse(event.date_start)
      const end = event.date_end ? Date.parse(event.date_end) : NaN
      return { start: clamp(start), end: clamp(Number.isFinite(end) && end > start ? end : start + 3_600_000) }
    }).filter(range => range.end > range.start)
  }, [events, dayKey, zone])
  const workStarts = useMemo(
    () => [...overlays.values()].flatMap(overlay => overlay.working.map(window => window.start)),
    [overlays],
  )
  const viewport = useGridViewport(dayKey, visitRanges, hourHeight, workStarts, columns.length > 0)

  const gridHeight = dayTimeline(dayKey, zone).minutes / 60 * hourHeight
  const template = `3.5rem repeat(${columns.length}, minmax(12rem, 1fr))`

  return (
    <section aria-label={`${t('calendar.staffColumns')} ${title}`}>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-[var(--workspace-ink)]">{title}</h3>
        <span className="text-xs text-[var(--workspace-muted)]">
          {visits.length === 0 ? t('calendar.noVisits') : t('calendar.staffColumns')}
        </span>
      </div>

      {columns.length === 0 ? (
        <p className="rounded-xl border border-[var(--workspace-line)] p-6 text-sm text-[var(--workspace-muted)]">
          {t('calendar.noStaff')}
        </p>
      ) : (
        <>
          {hasSchedule && (
            <div className="mb-2 flex flex-wrap items-center gap-3 text-[11px] text-[var(--workspace-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-4 rounded-sm border border-dashed border-[color-mix(in_srgb,var(--tint-green-ink)_60%,transparent)] bg-[var(--tint-green)]" />
                {t('calendar.free')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-4 rounded-sm border border-gray-300 bg-gray-200/80 dark:border-gray-600 dark:bg-gray-700/70" />
                {t('calendar.blocked')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-4 rounded-sm bg-gray-100/70 dark:bg-gray-900/40" />
                {t('calendar.nonWorking')}
              </span>
            </div>
          )}
          <OffscreenHint earlier={viewport.earlier} later={viewport.later}
            onEarlier={viewport.showEarlier} onLater={viewport.showLater} />
          <div ref={viewport.box} onScroll={viewport.onScroll} data-calendar-scroll tabIndex={0} role="region" aria-label={t('calendar.timeGrid')} className="max-h-[65vh] overflow-auto rounded-[22px] border border-[var(--workspace-card-border)] shadow-[var(--workspace-card-shadow)] bg-[var(--workspace-panel)]">
            <div className="grid" style={{ gridTemplateColumns: template }}>
              <div className="sticky left-0 top-0 z-30 border-b border-[var(--workspace-line)] bg-[var(--workspace-panel)]" />
              {columns.map((column, index) => (
                <div
                  key={column.id}
                  className="sticky top-0 z-20 flex min-w-0 items-center gap-2 border-b border-l border-[var(--workspace-line)] bg-[var(--workspace-panel)] px-2.5 py-2.5 text-xs font-semibold text-[var(--workspace-ink)]"
                  title={column.name}
                >
                  <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white"
                    style={{ background: STAFF_COLORS[index % STAFF_COLORS.length] }}>{column.name.trim().charAt(0).toUpperCase()}</span>
                  <span className="truncate">{column.name}</span>
                </div>
              ))}

              <div className="sticky left-0 z-10 bg-[var(--workspace-panel)]" style={{ height: gridHeight }}>
                <HourAxis hourHeight={hourHeight} dayKey={dayKey} timeZone={zone} />
              </div>
              {columns.map((column) => (
                <div
                  key={column.id}
                  className="border-l border-[var(--workspace-line)]"
                  style={{ height: gridHeight }}
                >
                  <DayGrid
                    day={day}
                    visits={visitsByStaff.get(column.id) ?? []}
                    timeZone={zone}
                    clientNames={clientNames}
                    onSelectVisit={handleSelectVisit}
                    overlay={overlays.get(column.id)}
                    preview={preview}
                    onDropVisit={onDropVisit}
                    onResizeVisit={onResizeVisit}
                    hourHeight={hourHeight}
                    showHeader={false}
                    showAxis={false}
                    contained={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
