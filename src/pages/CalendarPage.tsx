import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import { allPages } from '../api/allPages'
import Calendar from '../components/Calendar'
import SimpleCalendar from '../components/SimpleCalendar'
import { zonedDayKey } from '../utils/dates'
import type { CalendarVisit, MovePreview, ResizeVisitHandler } from '../components/calendar/DayGrid'
import StaffColumns, { type StaffColumn } from '../components/calendar/StaffColumns'
import WeekGrid from '../components/calendar/WeekGrid'
import MonthGrid from '../components/calendar/MonthGrid'
import { MONTH_GRID_DAYS, addCalendarMonths, monthGridStart } from '../components/calendar/monthRange'
import VisitDetailsDialog from '../components/calendar/VisitDetailsDialog'
import VisitForm from '../components/VisitForm'
import SidePanel from '../ui/SidePanel'
import { useWorkspaceAccessContext } from '../hooks/useWorkspaceAccess'
import FormError from '../components/FormError'
import { apiErrorMessage, apiErrorStatus } from '../api/errors'
import type { StaffScheduleData } from '../components/calendar/schedule'
import LoadingSpinner from '../components/LoadingSpinner'
import QueryError from '../components/QueryError'
import Button from '../ui/Button'
import Select from '../ui/Select'
import { useTranslation } from '../hooks/useTranslation'
import { useMyBusiness } from '../hooks/useMyBusiness'
import { useAuthStore } from '../store/authStore'
import { addCalendarDays, calendarDate, dayTimeline, timelineIso, timelineLabel } from '../components/calendar/timeline'
import ContextHint from '../components/onboarding/ContextHint'
import type { Schema, VisitOut } from '../api/types'

type CalendarView = 'day' | 'week' | 'month' | 'simple' | 'advanced'

interface EmployeeRow {
  employee_user_id: number
  employee_user?: { full_name?: string; email?: string | null } | null
}

interface DragPreview {
  visit: CalendarVisit
  dayKey: string
  startMin: number
  endMin: number
  // a stretched visit (W3): same start, new end
  resize?: boolean
}

const visitDurationMinutes = (visit: VisitOut): number => {
  const start = new Date(visit.date_start).getTime()
  const end = visit.date_end ? new Date(visit.date_end).getTime() : Number.NaN
  const minutes = (end - start) / 60_000
  // a visit without a usable end is previewed and moved as one hour, like the grid draws it
  return Number.isFinite(minutes) && minutes > 0 ? minutes : 60
}

async function fetchVisits(from?: string, to?: string, signal?: AbortSignal): Promise<VisitOut[]> {
  // a month of a busy salon is a few dozen pages; four at a time stays well inside the API's pool
  return allPages<VisitOut>(async page => (await api.get<Schema<'PaginatedResponse_VisitOut_'>>('/visits/', {
    params: { date_from: from, date_to: to, calendar_overlap: from && to ? true : undefined, page, per_page: 100 }, signal,
  })).data, { parallel: 4 })
}

// the employees list is paged (100 at most); a salon bigger than one page still gets every column
const EMPLOYEES_PAGE = 100

async function fetchActiveEmployees(signal?: AbortSignal): Promise<EmployeeRow[]> {
  const rows: EmployeeRow[] = []
  for (let page = 1; ; page++) {
    const { data } = await api.get('/employees/', { params: { is_active: true, page, per_page: EMPLOYEES_PAGE }, signal })
    const items: EmployeeRow[] = Array.isArray(data) ? data : []
    rows.push(...items)
    if (items.length < EMPLOYEES_PAGE) return rows
  }
}

// /schedules/calendar takes up to 100 masters a call
const SCHEDULES_CHUNK = 100

async function fetchSchedules(staffIds: number[], dateFrom: string, dateTo: string, signal?: AbortSignal) {
  const chunks: number[][] = []
  for (let index = 0; index < staffIds.length; index += SCHEDULES_CHUNK) chunks.push(staffIds.slice(index, index + SCHEDULES_CHUNK))
  const byStaff = new Map<number, StaffScheduleData>()
  // a refused or failed chunk leaves its masters without data, so the grid shades nothing it doesn't know
  await Promise.all(chunks.map((chunk) => api.get<Schema<'SpecialistScheduleOut'>[]>('/schedules/calendar', {
    params: { specialist_id: chunk, date_from: dateFrom, date_to: dateTo },
    paramsSerializer: { indexes: null },
    signal,
  }).then(({ data }) => {
    for (const row of data) {
      byStaff.set(row.specialist_id, { work: row.work, blocks: row.blocks, exceptions: row.exceptions, complete: true })
    }
  }).catch(() => undefined)))
  return byStaff
}

// the month grids draw in the browser's time, like they group visits; six weeks around the 1st cover them
const monthStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1)

function monthGridRange(month: Date) {
  return {
    start: new Date(month.getFullYear(), month.getMonth(), 1 - 7).toISOString(),
    end: new Date(month.getFullYear(), month.getMonth() + 1, 1 + 14).toISOString(),
  }
}

export default function CalendarPage() {
  const { t } = useTranslation()
  const { user, sessionRevision } = useAuthStore()
  const [view, setView] = useState<CalendarView>('day')
  // null = follow the salon's today; it only becomes a fixed date once someone moves through days
  const [pickedDay, setPickedDay] = useState<string | null>(null)
  const [selectedVisit, setSelectedVisit] = useState<CalendarVisit | null>(null)
  const [dragPreview, setDragPreview] = useState<DragPreview | null>(null)
  const [moveError, setMoveError] = useState('')
  const [moveSaving, setMoveSaving] = useState(false)
  const [editingVisit, setEditingVisit] = useState<number | null>(null)
  const queryClient = useQueryClient()
  // read-only/blocked workspaces still see the details, but nothing that would be refused
  const access = useWorkspaceAccessContext()
  const canManage = !access || access.crm_mode === 'full'
  const { data: business } = useMyBusiness()
  const timeZone = business?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone
  const today = zonedDayKey(new Date(), timeZone)
  const dayKey = pickedDay ?? today
  const day = useMemo(() => calendarDate(dayKey, timeZone), [dayKey, timeZone])
  const isRangeView = view === 'day' || view === 'week'
  const isLegacyMonth = view === 'simple' || view === 'advanced'
  const weekKey = addCalendarDays(dayKey, -((new Date(`${dayKey}T12:00:00Z`).getUTCDay() + 6) % 7))
  const weekStart = useMemo(() => calendarDate(weekKey, timeZone), [weekKey, timeZone])
  const range = useMemo(() => {
    const first = view === 'week' ? weekKey : dayKey
    return { start: timelineIso(first, 0, timeZone), end: timelineIso(addCalendarDays(first, view === 'week' ? 7 : 1), 0, timeZone) }
  }, [dayKey, weekKey, view, timeZone])

  // the month views read their visible grid only: the whole history of a busy salon is hundreds of pages
  const [month, setMonth] = useState(() => monthStart(new Date()))
  const monthRange = useMemo(() => monthGridRange(month), [month])
  const legacyQuery = useQuery<VisitOut[]>({
    queryKey: ['visits', 'calendar', 'month', sessionRevision, user?.id, user?.business_id, user?.employer_id, monthRange.start, monthRange.end],
    queryFn: ({ signal }) => fetchVisits(monthRange.start, monthRange.end, signal),
    enabled: isLegacyMonth,
  })
  const followMonth = (date: Date) => {
    const next = monthStart(date)
    if (next.getTime() !== month.getTime()) setMonth(next)
  }
  const { data: visits, refetch } = legacyQuery

  const rangeQuery = useQuery<VisitOut[]>({
    queryKey: ['visits', 'calendar', 'range', sessionRevision, user?.id, user?.business_id, user?.employer_id, range.start, range.end],
    queryFn: ({ signal }) => fetchVisits(range.start, range.end, signal),
    enabled: isRangeView,
  })

  const managesStaff = user?.role === 'admin' || user?.role === 'business_owner'
  const { data: employees, isPending: employeesPending } = useQuery<EmployeeRow[]>({
    queryKey: ['employees', true],
    queryFn: ({ signal }) => fetchActiveEmployees(signal),
    enabled: (view === 'day' || view === 'week' || view === 'month') && managesStaff,
  })

  // the month (W4): visits per salon day in one small answer, not every visit of six weeks
  const monthKey = dayKey.slice(0, 7)
  // one master for the week and the month (owner and admin); null = everyone
  const [staffFilter, setStaffFilter] = useState<number | null>(null)
  const monthCountsRange = useMemo(() => {
    const first = monthGridStart(monthKey)
    return { start: timelineIso(first, 0, timeZone), end: timelineIso(addCalendarDays(first, MONTH_GRID_DAYS), 0, timeZone) }
  }, [monthKey, timeZone])
  const monthCounts = useQuery({
    queryKey: ['visits', 'calendar', 'day-counts', sessionRevision, user?.id, user?.business_id, user?.employer_id,
      monthCountsRange.start, monthCountsRange.end, staffFilter],
    queryFn: async ({ signal }) => {
      const { data } = await api.get<Schema<'VisitDayCountOut'>[]>('/visits/day-counts', {
        params: { date_from: monthCountsRange.start, date_to: monthCountsRange.end, ...(staffFilter ? { specialist_id: staffFilter } : {}) },
        signal,
      })
      return new Map(data.map((row) => [row.day, row.count]))
    },
    enabled: view === 'month',
  })
  const openDay = (key: string) => {
    setPickedDay(key)
    setView('day')
  }

  const staff = useMemo<StaffColumn[]>(() => {
    if (!user) return []
    const rows: StaffColumn[] = [{ id: user.id, name: user.full_name }]
    if (managesStaff) {
      for (const employee of employees ?? []) {
        if (rows.some((row) => row.id === employee.employee_user_id)) continue
        rows.push({
          id: employee.employee_user_id,
          name: employee.employee_user?.full_name
            || employee.employee_user?.email
            || `#${employee.employee_user_id}`,
        })
      }
    }
    return rows
  }, [user, employees, managesStaff])

  const clientNames = useMemo(() => {
    const names = new Map<number, string>()
    for (const visit of rangeQuery.data ?? []) {
      if (visit.client_name) names.set(visit.client_id, visit.client_name)
    }
    return names
  }, [rangeQuery.data])

  const selectedVisitName = selectedVisit
    ? clientNames.get(selectedVisit.client_id)
      || selectedVisit.client_name
      || selectedVisit.service_name
      || `#${selectedVisit.id}`
    : ''

  const dragPreviewName = dragPreview
    ? clientNames.get(dragPreview.visit.client_id)
      || dragPreview.visit.client_name
      || dragPreview.visit.service_name
      || `#${dragPreview.visit.id}`
    : ''

  const handleDropVisit = (visitId: number, targetDayKey: string, rawStartMin: number) => {
    const visit = (rangeQuery.data ?? []).find((item) => item.id === visitId)
    if (!visit) return
    const duration = visitDurationMinutes(visit)
    const snapped = Math.round(rawStartMin / 5) * 5
    const startMin = snapped
    setMoveError('')
    setDragPreview({ visit, dayKey: targetDayKey, startMin, endMin: startMin + duration })
  }

  const handleResizeVisit: ResizeVisitHandler = (visitId, targetDayKey, endMin, problem) => {
    const visit = (rangeQuery.data ?? []).find((item) => item.id === visitId)
    if (!visit) return
    if (problem) {
      // the grid has already drawn the card back
      setDragPreview(null)
      setMoveError(t(problem === 'overlap' ? 'calendar.resizeOverlap' : 'calendar.resizeAfterHours'))
      return
    }
    const startMin = (Date.parse(visit.date_start) - dayTimeline(targetDayKey, timeZone).start) / 60_000
    setMoveError('')
    setDragPreview({ visit, dayKey: targetDayKey, startMin, endMin, resize: true })
  }

  const cancelDragPreview = () => {
    if (moveSaving) return
    setDragPreview(null)
    setMoveError('')
  }

  const confirmDragMove = async () => {
    if (!dragPreview || moveSaving) return
    const startIso = timelineIso(dragPreview.dayKey, dragPreview.startMin, timeZone)
    const payload: { date_start: string; date_end?: string } = { date_start: startIso }
    if (dragPreview.resize || dragPreview.visit.date_end) {
      const duration = dragPreview.endMin - dragPreview.startMin
      payload.date_end = new Date(new Date(startIso).getTime() + duration * 60_000).toISOString()
    }

    setMoveSaving(true)
    setMoveError('')
    try {
      await api.put(`/visits/${dragPreview.visit.id}`, payload)
      // only a confirmed, accepted move removes the old block
      setDragPreview(null)
      rangeQuery.refetch()
    } catch (error) {
      const resize = dragPreview.resize
      setDragPreview(null)
      setMoveError(
        apiErrorStatus(error) === 409
          ? t(resize ? 'calendar.resizeOverlap' : 'calendar.moveConflict')
          : apiErrorMessage(error, t(resize ? 'calendar.resizeError' : 'calendar.moveError')),
      )
    } finally {
      setMoveSaving(false)
    }
  }

  const movePreview: MovePreview | undefined = dragPreview
    ? {
        dayKey: dragPreview.dayKey,
        startMin: dragPreview.startMin,
        endMin: dragPreview.endMin,
        label: `${t(dragPreview.resize ? 'calendar.resizeTitle' : 'calendar.moveSubmit')} ${timelineLabel(timelineIso(dragPreview.dayKey, dragPreview.startMin, timeZone), timeZone, dayTimeline(dragPreview.dayKey, timeZone).minutes !== 1440)}–${timelineLabel(timelineIso(dragPreview.dayKey, dragPreview.endMin, timeZone), timeZone, dayTimeline(dragPreview.dayKey, timeZone).minutes !== 1440)}`,
      }
    : undefined

  const staffIds = useMemo(() => staff.map((member) => member.id), [staff])
  const scheduleQuery = useQuery({
    queryKey: ['schedules', 'calendar', dayKey, staffIds],
    queryFn: ({ signal }) => fetchSchedules(staffIds, dayKey, dayKey, signal),
    // wait for the employees, or the owner's own column is asked first and then everyone again
    enabled: view === 'day' && staffIds.length > 0 && (!managesStaff || !employeesPending),
    staleTime: 60_000,
  })
  const schedules = scheduleQuery.data

  // the week shades one master's hours: the one picked, or a master's own week
  const weekStaff = managesStaff ? staffFilter : user?.id ?? null
  const weekScheduleQuery = useQuery({
    queryKey: ['schedules', 'calendar', 'week', weekKey, weekStaff],
    queryFn: ({ signal }) => fetchSchedules([weekStaff as number], weekKey, addCalendarDays(weekKey, 6), signal),
    enabled: view === 'week' && weekStaff != null,
    staleTime: 60_000,
  })
  const weekSchedule = weekStaff != null ? weekScheduleQuery.data?.get(weekStaff) : undefined

  const description = view === 'day'
    ? t('calendar.dayViewDescription')
    : view === 'week'
      ? t('calendar.weekViewDescription')
      : view === 'month'
        ? t('calendar.monthCountsDescription')
        : view === 'simple'
          ? t('calendar.simpleViewDescription')
          : t('calendar.advancedViewDescription')

  const rangeEmpty = isRangeView && !rangeQuery.isLoading && !rangeQuery.isError && (rangeQuery.data?.length ?? 0) === 0
  const monthEmpty = isLegacyMonth && !legacyQuery.isLoading && !legacyQuery.isError && (visits?.length ?? 0) === 0
  // an empty day is not an empty salon: the first-visit hint waits until we know there are none at all
  const anyVisit = useQuery({
    queryKey: ['visits', 'calendar', 'any', sessionRevision, user?.id, user?.business_id, user?.employer_id],
    queryFn: async ({ signal }) => (await api.get<Schema<'PaginatedResponse_VisitOut_'>>('/visits/', {
      params: { page: 1, per_page: 1 }, signal,
    })).data.total,
    enabled: rangeEmpty || monthEmpty,
  })
  const showHint = (rangeEmpty || monthEmpty) && anyVisit.data === 0

  const goToToday = () => setPickedDay(null)

  return (
    <div>
      <div className="page-toolbar">
        <div>
          <h1 className="page-title">{t('calendar.title')}</h1>
          <p className="page-subtitle">{description}</p>
        </div>
        <label className="flex w-full items-center gap-3 text-xs text-[var(--workspace-muted)] sm:w-auto">
          <span className="shrink-0">{t('calendar.view')}</span>
          <Select aria-label={t('calendar.view')} value={view} className="sm:w-48"
            onChange={event => setView(event.target.value as CalendarView)}>
            <option value="day">{t('calendar.dayView')}</option>
            <option value="week">{t('calendar.weekView')}</option>
            <option value="month">{t('calendar.monthCounts')}</option>
            <option value="simple">{t('calendar.simpleView')}</option>
            <option value="advanced">{t('calendar.advancedView')}</option>
          </Select>
        </label>
      </div>

      {isRangeView && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => setPickedDay(addCalendarDays(dayKey, view === 'week' ? -7 : -1))}
          >
            {t('calendar.previous')}
          </Button>
          <Button
            variant="secondary"
            onClick={() => setPickedDay(addCalendarDays(dayKey, view === 'week' ? 7 : 1))}
          >
            {t('calendar.next')}
          </Button>
          <Button variant="quiet" onClick={goToToday}>
            {t('calendar.today')}
          </Button>
          {view === 'week' && managesStaff && (
            <Select aria-label={t('visits.specialist')} className="ml-auto sm:w-56" value={staffFilter ?? ''}
              onChange={(event) => setStaffFilter(event.target.value ? Number(event.target.value) : null)}>
              <option value="">{t('calendar.allSpecialists')}</option>
              {staff.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
            </Select>
          )}
        </div>
      )}

      {view === 'month' && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={() => setPickedDay(`${addCalendarMonths(monthKey, -1)}-01`)}>
            {t('calendar.previous')}
          </Button>
          <Button variant="secondary" onClick={() => setPickedDay(`${addCalendarMonths(monthKey, 1)}-01`)}>
            {t('calendar.next')}
          </Button>
          <Button variant="quiet" onClick={goToToday}>
            {t('calendar.today')}
          </Button>
          {managesStaff && (
            <Select aria-label={t('visits.specialist')} className="ml-auto sm:w-56" value={staffFilter ?? ''}
              onChange={(event) => setStaffFilter(event.target.value ? Number(event.target.value) : null)}>
              <option value="">{t('calendar.allSpecialists')}</option>
              {staff.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
            </Select>
          )}
        </div>
      )}

      {showHint && <ContextHint hint="calendar" to="/app/visits" />}

      {moveError && (
        <div role="alert" className="mb-4">
          <FormError message={moveError} />
        </div>
      )}

      <div className="ui-card min-w-0 p-3 sm:p-4">
        {isRangeView && (
          rangeQuery.isError ? (
            <QueryError retry={() => rangeQuery.refetch()} />
          ) : rangeQuery.isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : view === 'day' ? (
            <StaffColumns
              day={day}
              visits={rangeQuery.data ?? []}
              staff={staff}
              schedules={schedules}
              timeZone={timeZone}
              clientNames={clientNames}
              onSelectVisit={setSelectedVisit}
              preview={movePreview}
              onDropVisit={canManage ? handleDropVisit : undefined}
              onResizeVisit={canManage ? handleResizeVisit : undefined}
            />
          ) : (
            <WeekGrid
              weekStart={weekStart}
              visits={rangeQuery.data ?? []}
              staffId={managesStaff ? staffFilter : null}
              schedule={weekSchedule}
              timeZone={timeZone}
              clientNames={clientNames}
              onSelectVisit={setSelectedVisit}
              preview={movePreview}
              onDropVisit={canManage ? handleDropVisit : undefined}
              onResizeVisit={canManage ? handleResizeVisit : undefined}
            />
          )
        )}
        {view === 'month' && (monthCounts.isError ? (
          <QueryError retry={() => monthCounts.refetch()} />
        ) : monthCounts.isLoading ? (
          <div className="flex h-64 items-center justify-center"><LoadingSpinner size="lg" /></div>
        ) : (
          <MonthGrid monthKey={monthKey} counts={monthCounts.data ?? new Map()} today={today} onPickDay={openDay} />
        ))}
        {isLegacyMonth && (legacyQuery.isError ? (
          <QueryError retry={() => refetch()} />
        ) : legacyQuery.isLoading ? (
          <div className="flex h-64 items-center justify-center"><LoadingSpinner size="lg" /></div>
        ) : view === 'simple' ? (
          <SimpleCalendar visits={visits || []} onRefresh={() => refetch()} month={month} onMonthChange={followMonth} />
        ) : (
          <Calendar visits={visits || []} onRefresh={() => refetch()} month={month} onMonthChange={followMonth} />
        ))}
      </div>

      {dragPreview && (
        <div
          role="region"
          aria-live="polite"
          aria-label={t(dragPreview.resize ? 'calendar.resizeTitle' : 'calendar.moveTitle')}
          className="fixed inset-x-4 bottom-20 z-40 lg:bottom-4 mx-auto max-w-xl rounded-xl border border-[var(--workspace-line)] bg-[var(--workspace-panel)] p-4 shadow-xl"
        >
          <p className="text-sm font-medium text-[var(--workspace-ink)]">
            {t(dragPreview.resize ? 'calendar.resizeTitle' : 'calendar.moveTitle')}: {dragPreviewName}
          </p>
          <p className="mt-1 text-xs text-[var(--workspace-muted)]">
            {dragPreview.dayKey} · {timelineLabel(timelineIso(dragPreview.dayKey, dragPreview.startMin, timeZone), timeZone, dayTimeline(dragPreview.dayKey, timeZone).minutes !== 1440)}–{timelineLabel(timelineIso(dragPreview.dayKey, dragPreview.endMin, timeZone), timeZone, dayTimeline(dragPreview.dayKey, timeZone).minutes !== 1440)}
          </p>
          <div className="mt-3 flex justify-end gap-2">
            <Button variant="secondary" onClick={cancelDragPreview} disabled={moveSaving}>
              {t('common.cancel')}
            </Button>
            <Button onClick={confirmDragMove} disabled={moveSaving}>
              {moveSaving ? t('calendar.moving') : t(dragPreview.resize ? 'common.save' : 'calendar.moveSubmit')}
            </Button>
          </div>
        </div>
      )}

      {selectedVisit && (
        <VisitDetailsDialog
          visit={selectedVisit}
          name={selectedVisitName}
          staffName={staff.find((member) => member.id === selectedVisit.specialist_id)?.name}
          timeZone={timeZone}
          canManage={canManage}
          onClose={() => setSelectedVisit(null)}
          onMoved={() => {
            setSelectedVisit(null)
            rangeQuery.refetch()
          }}
          onEdit={(visitId) => {
            setSelectedVisit(null)
            setEditingVisit(visitId)
          }}
        />
      )}

      {editingVisit !== null && canManage && (
        <SidePanel title={t('visits.editVisit')} onClose={() => setEditingVisit(null)}>
          <VisitForm
            visitId={editingVisit}
            onSuccess={() => {
              setEditingVisit(null)
              queryClient.invalidateQueries({ queryKey: ['visits'] })
            }}
            onCancel={() => setEditingVisit(null)}
          />
        </SidePanel>
      )}
    </div>
  )
}
