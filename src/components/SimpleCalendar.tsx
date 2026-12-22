import { useState, useMemo } from 'react'
import Calendar from 'react-calendar'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { cs } from 'date-fns/locale'
import { enUS } from 'date-fns/locale'
import { useQueryClient } from '@tanstack/react-query'
import 'react-calendar/dist/Calendar.css'
import VisitForm from './VisitForm'
import { useTranslation } from '../hooks/useTranslation'
import { useLocaleStore } from '../store/localeStore'
import type { VisitOut } from '../api/types'

interface SimpleCalendarProps {
  visits: VisitOut[]
  onRefresh: () => void
  // the month on screen; the page reads visits for it
  month?: Date
  onMonthChange?: (month: Date) => void
}

const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()

export default function SimpleCalendar({ visits, onRefresh, month, onMonthChange }: SimpleCalendarProps) {
  const { t } = useTranslation()
  const locale = useLocaleStore((state) => state.locale)
  const queryClient = useQueryClient()
  const [selectedDate, setSelectedDate] = useState<Date>(() => month && !sameMonth(month, new Date()) ? month : new Date())
  const [shownMonth, setShownMonth] = useState<Date>(() => month ?? new Date())
  const [selectedSlot, setSelectedSlot] = useState<{ start: Date; end: Date } | null>(null)
  const [editingVisitId, setEditingVisitId] = useState<number | undefined>()
  const [showForm, setShowForm] = useState(false)
  
  const dateLocale = locale === 'ru' ? ru : locale === 'cs' ? cs : enUS

  const visitsByDate = useMemo(() => {
    const grouped: Record<string, VisitOut[]> = {}
    visits.forEach((visit) => {
      const dateKey = format(new Date(visit.date_start), 'yyyy-MM-dd')
      if (!grouped[dateKey]) {
        grouped[dateKey] = []
      }
      grouped[dateKey].push(visit)
    })
    return grouped
  }, [visits])

  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
    const start = new Date(date)
    start.setHours(9, 0, 0, 0)
    const end = new Date(start)
    end.setHours(10, 0, 0, 0)
    setSelectedSlot({ start, end })
    setEditingVisitId(undefined)
    setShowForm(true)
  }

  const handleVisitClick = (visit: VisitOut) => {
    setEditingVisitId(visit.id)
    setShowForm(true)
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setSelectedSlot(null)
    setEditingVisitId(undefined)
    onRefresh()
    queryClient.invalidateQueries({ queryKey: ['visits-statistics'] })
    queryClient.invalidateQueries({ queryKey: ['clients-statistics'] })
  }

  const handleFormCancel = () => {
    setShowForm(false)
    setSelectedSlot(null)
    setEditingVisitId(undefined)
  }

  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view !== 'month') return null
    const dateKey = format(date, 'yyyy-MM-dd')
    const dayVisits = visitsByDate[dateKey] || []
    if (dayVisits.length === 0) return null

    return (
      <>
        <span className="absolute right-2 top-2 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--workspace-ink)] px-1.5 text-[10.5px] font-medium tabular-nums text-[var(--workspace-panel)]">
          {dayVisits.length}
        </span>
        <span className="mt-auto flex gap-1">
          {dayVisits.slice(0, 3).map((visit) => <span key={visit.id} className="h-1.5 w-1.5 rounded-full bg-[var(--x-purple)]" />)}
        </span>
      </>
    )
  }

  // the page also hands over the edges of the neighbouring months; the counts are for the month on screen
  const monthVisits = useMemo(
    () => visits.filter((visit) => sameMonth(new Date(visit.date_start), shownMonth)),
    [visits, shownMonth],
  )
  const totalEventsThisMonth = monthVisits.length

  const dayVisits = visitsByDate[format(selectedDate, 'yyyy-MM-dd')] || []

  const insights = [
    { label: t('visits.completed'), value: monthVisits.filter((v) => v.status === 'completed').length },
    { label: t('visits.planned'), value: monthVisits.filter((v) => v.status === 'planned').length },
    { label: t('visits.inProgress'), value: monthVisits.filter((v) => v.status === 'in_progress').length },
    { label: t('visits.cancelled'), value: monthVisits.filter((v) => v.status === 'cancelled').length },
  ]

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_300px]">
      <div className="ui-card p-5">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[var(--x-lavender)] px-3 py-1 text-xs font-medium text-[var(--workspace-accent)]">
            {t('calendar.monthView')}
          </span>
          <span className="text-xs text-[var(--workspace-muted)] tabular-nums">
            {totalEventsThisMonth} {t('calendar.eventsThisMonth')}
          </span>
        </div>
        <Calendar
          onChange={(value) => {
            if (value instanceof Date) {
              setSelectedDate(value)
            } else if (Array.isArray(value) && value[0] instanceof Date) {
              setSelectedDate(value[0])
            }
          }}
          value={selectedDate}
          defaultActiveStartDate={month}
          onActiveStartDateChange={({ activeStartDate, view }) => {
            if (view !== 'month' || !activeStartDate) return
            setShownMonth(activeStartDate)
            onMonthChange?.(activeStartDate)
          }}
          onClickDay={handleDateClick}
          tileContent={tileContent}
          className="w-full"
        />
      </div>

      <div className="space-y-4">
        {}
        <div className="ui-card p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 dark:text-gray-300">{t('calendar.selectedDay')}</h3>
          <p className="text-lg font-bold text-gray-900 mb-2 dark:text-gray-100">
            {format(selectedDate, 'EEEE, MMMM d', { locale: dateLocale })}
          </p>
          {showForm ? (
            <div>
              <button
                onClick={handleFormCancel}
                className="mb-4 text-sm text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ← {t('common.cancel')}
              </button>
              <VisitForm
                visitId={editingVisitId}
                onSuccess={handleFormSuccess}
                onCancel={handleFormCancel}
                initialDateStart={selectedSlot?.start}
                initialDateEnd={selectedSlot?.end}
              />
            </div>
          ) : (
            <div className="space-y-2">
              {dayVisits.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('calendar.noVisits')}</p>
              ) : (
                dayVisits.map((visit) => (
                  <div
                    key={visit.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleVisitClick(visit)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleVisitClick(visit) }
                    }}
                    className="cursor-pointer rounded-xl bg-[var(--workspace-fill)] p-3 transition-colors hover:bg-[var(--x-lavender)]"
                  >
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {visit.service_name || t('visits.title')}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {format(new Date(visit.date_start), 'HH:mm', { locale: dateLocale })}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {}
        <div className="ui-card p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('calendar.insights')}</h3>
          <p className="text-xs text-gray-500 mb-3 dark:text-gray-400">{t('calendar.insightsTitle')}</p>
          <div className="grid grid-cols-2 gap-3">
            {insights.map((item) => (
              <div key={item.label} className="rounded-2xl bg-[var(--workspace-fill)] p-3.5">
                <p className="text-xs text-[var(--workspace-muted)]">{item.label}</p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] tabular-nums">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}


