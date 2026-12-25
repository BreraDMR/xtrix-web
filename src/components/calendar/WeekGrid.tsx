import { useMemo } from 'react'
import { format, parseISO } from 'date-fns'
import { cs, enUS, ru } from 'date-fns/locale'
import DayGrid, {
  HourAxis,
  type CalendarVisit,
  type MovePreview,
  type ResizeVisitHandler,
} from './DayGrid'
import { chainOverview, expandVisit, type CalendarEvent } from './chain'
import { buildDayOverlay, type DayOverlay, type StaffScheduleData } from './schedule'
import { addCalendarDays, calendarDate, dayTimeline } from './timeline'
import { shortWeekday, zonedDayKey } from '../../utils/dates'
import { useGridViewport } from './viewport'
import OffscreenHint from './OffscreenHint'
import { useTranslation } from '../../hooks/useTranslation'
import { useLocaleStore } from '../../store/localeStore'

interface WeekGridProps {
  weekStart: Date
  visits: CalendarVisit[]
  timeZone?: string
  clientNames?: ReadonlyMap<number, string>
  onSelectVisit?: (visit: CalendarVisit) => void
  preview?: MovePreview
  onDropVisit?: (visitId: number, dayKey: string, startMin: number) => void
  onResizeVisit?: ResizeVisitHandler
  hourHeight?: number
  // one master's week: only their visits and chain steps
  staffId?: number | null
  // that master's working hours, breaks and day-offs for the week; shaded like the day view
  schedule?: StaffScheduleData
}

const DAYS_IN_WEEK = 7

export default function WeekGrid({
  weekStart,
  visits,
  timeZone,
  clientNames,
  onSelectVisit,
  preview,
  onDropVisit,
  onResizeVisit,
  hourHeight = 64,
  staffId,
  schedule,
}: WeekGridProps) {
  const { t } = useTranslation()
  const locale = useLocaleStore((state) => state.locale)
  const zone = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone
  const dateLocale = locale === 'ru' ? ru : locale === 'cs' ? cs : enUS

  const days = useMemo(
    () => Array.from({ length: DAYS_IN_WEEK }, (_, index) => calendarDate(addCalendarDays(zonedDayKey(weekStart, zone), index), zone)),
    [weekStart, zone],
  )
  const events = useMemo<CalendarEvent[]>(
    () => staffId == null
      ? visits.map(chainOverview)
      : visits.flatMap(expandVisit).filter(event => event.specialist_id === staffId),
    [visits, staffId],
  )
  const todayKey = zonedDayKey(new Date(), zone)
  const title = `${format(parseISO(zonedDayKey(weekStart, zone)), 'd MMM', { locale: dateLocale })} – ${format(
    parseISO(addCalendarDays(zonedDayKey(weekStart, zone), DAYS_IN_WEEK - 1)),
    'd MMM yyyy',
    { locale: dateLocale },
  )}`
  const gridHeight = Math.max(...days.map(date => dayTimeline(zonedDayKey(date, zone), zone).minutes)) / 60 * hourHeight
  const variedDays = days.some(date => dayTimeline(zonedDayKey(date, zone), zone).minutes !== 1440)
  // every visit as minutes from its own day's midnight, so the week opens near work like the day does
  const visitRanges = useMemo(() => days.flatMap(date => {
    const timeline = dayTimeline(zonedDayKey(date, zone), zone)
    return events.flatMap(event => {
      const start = Date.parse(event.date_start)
      const rawEnd = event.date_end ? Date.parse(event.date_end) : NaN
      const end = Number.isFinite(rawEnd) && rawEnd > start ? rawEnd : start + 3_600_000
      const from = Math.max(start, timeline.start)
      const to = Math.min(end, timeline.end)
      return to > from ? [{ start: (from - timeline.start) / 60_000, end: (to - timeline.start) / 60_000 }] : []
    })
  }), [days, events, zone])
  // an unreadable schedule shades nothing rather than closing the whole week
  const overlays = useMemo(() => {
    const built = new Map<string, DayOverlay>()
    if (!schedule?.complete) return built
    for (const date of days) {
      const key = zonedDayKey(date, zone)
      built.set(key, buildDayOverlay(key, zone, schedule, events))
    }
    return built
  }, [days, events, schedule, zone])
  const workStarts = useMemo(
    () => [...overlays.values()].flatMap(overlay => overlay.working.map(window => window.start)),
    [overlays],
  )
  const viewport = useGridViewport(zonedDayKey(weekStart, zone), visitRanges, hourHeight, workStarts)

  return (
    <section aria-label={`${t('calendar.weekView')} ${title}`}>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-[var(--workspace-ink)]">{title}</h3>
        <span className="text-xs text-[var(--workspace-muted)]">
          {events.length === 0 ? t('calendar.noVisits') : t('calendar.weekView')}
        </span>
      </div>

      <OffscreenHint earlier={viewport.earlier} later={viewport.later}
        onEarlier={viewport.showEarlier} onLater={viewport.showLater} />
      <div ref={viewport.box} onScroll={viewport.onScroll} data-calendar-scroll tabIndex={0} role="region"
        aria-label={t('calendar.timeGrid')} className="max-h-[70vh] overflow-auto rounded-[22px] border border-[var(--workspace-card-border)] shadow-[var(--workspace-card-shadow)] bg-[var(--workspace-panel)]">
        <div
          className="grid"
          style={{ gridTemplateColumns: `3.5rem repeat(${DAYS_IN_WEEK}, minmax(8rem, 1fr))` }}
        >
          <div className="sticky left-0 top-0 z-30 border-b border-[var(--workspace-line)] bg-[var(--workspace-panel)]" />
          {days.map((date) => {
            const isToday = zonedDayKey(date, zone) === todayKey
            return (
              <div
                key={date.toISOString()}
                className={`sticky top-0 z-20 border-b border-l border-[var(--workspace-line)] bg-[var(--workspace-panel)] px-2 py-2 text-xs font-semibold ${
                  isToday ? 'text-[var(--workspace-accent)]' : 'text-[var(--workspace-ink)]'
                }`}
              >
                {`${shortWeekday(parseISO(zonedDayKey(date, zone)), dateLocale)} ${format(parseISO(zonedDayKey(date, zone)), 'd')}`}
              </div>
            )
          })}

          <div className="sticky left-0 z-10 bg-[var(--workspace-panel)]" style={{ height: gridHeight }}>
            {!variedDays && <HourAxis hourHeight={hourHeight} />}
          </div>
          {days.map((date) => (
            <div
              key={date.toISOString()}
              className="border-l border-[var(--workspace-line)]"
              style={{ height: gridHeight }}
            >
              <DayGrid
                day={date}
                visits={events}
                overlay={overlays.get(zonedDayKey(date, zone))}
                timeZone={zone}
                clientNames={clientNames}
                onSelectVisit={onSelectVisit && (event => onSelectVisit(event.origin ?? event))}
                preview={preview}
                onDropVisit={onDropVisit}
                onResizeVisit={onResizeVisit}
                hourHeight={hourHeight}
                showHeader={false}
                showAxis={variedDays}
                contained={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
