import { useQuery } from '@tanstack/react-query'
import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'

type Report = Schema<'StaffLoadResponse'>
type Slice = { available_minutes: number; booked_minutes: number }

const MAX_DAYS = 92

// the api takes at most 92 days: a longer period keeps its end and is cut to the last 92 days
function lastDays(dateFrom: string, dateTo: string): { from: string; to: string; cut: boolean } {
  const end = new Date(`${dateTo}T00:00:00Z`)
  const earliest = new Date(end.getTime() - MAX_DAYS * 86_400_000).toISOString().slice(0, 10)
  return dateFrom < earliest ? { from: earliest, to: dateTo, cut: true } : { from: dateFrom, to: dateTo, cut: false }
}

const hours = (minutes: number) => `${Math.round(minutes / 6) / 10} h`
const share = (slice: Slice) => slice.available_minutes ? `${Math.round(1000 * slice.booked_minutes / slice.available_minutes) / 10}%` : '—'

/** How much of their working time the masters are booked (R10): schedule minus breaks vs visits and chain items. */
export default function StaffLoadPanel({ dateFrom, dateTo }: { dateFrom: string; dateTo: string }) {
  const { t, locale } = useTranslation()
  const period = lastDays(dateFrom, dateTo)
  const report = useQuery({
    queryKey: ['staff-load', period.from, period.to],
    queryFn: async () => (await api.get<Report>('/analytics/staff-load', { params: { date_from: period.from, date_to: period.to } })).data,
  })
  if (report.isError) return <QueryError retry={() => void report.refetch()} />
  if (!report.data) return <LoadingSpinner />
  const masters = report.data.masters
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' })
  // 2024-01-01 was a Monday: weekday 0 of the api
  const dayName = (index: number) => weekday.format(new Date(Date.UTC(2024, 0, 1 + index)))
  const sum = (pick: (m: Report['masters'][number]) => Slice[], index: number): Slice => masters.reduce(
    (acc, m) => ({ available_minutes: acc.available_minutes + pick(m)[index].available_minutes,
      booked_minutes: acc.booked_minutes + pick(m)[index].booked_minutes }), { available_minutes: 0, booked_minutes: 0 })
  const workingHours = Array.from({ length: 24 }, (_, hour) => hour).filter(hour => sum(m => m.by_hour, hour).available_minutes > 0)

  return (
    <div className="space-y-6">
      <p className="text-sm text-[var(--workspace-muted)]">
        {t('staffLoad.hint')}{period.cut ? ` ${t('staffLoad.cut')}` : ''} ({report.data.timezone})
      </p>
      <div className="ui-card overflow-x-auto rounded-lg p-4">
        <table aria-label={t('staffLoad.title')} className="w-full text-left text-sm">
          <thead className="text-xs text-[var(--workspace-muted)]">
            <tr>
              <th className="py-1 pr-3 font-medium">{t('staffLoad.master')}</th>
              <th className="py-1 pr-3 font-medium">{t('staffLoad.working')}</th>
              <th className="py-1 pr-3 font-medium">{t('staffLoad.booked')}</th>
              <th className="py-1 pr-3 font-medium">{t('staffLoad.load')}</th>
              <th className="py-1 font-medium">{t('staffLoad.outside')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--workspace-line)]">
            {masters.map(master => (
              <tr key={master.specialist_id}>
                <td className="py-1 pr-3">{master.name ?? `#${master.specialist_id}`}</td>
                <td className="py-1 pr-3 tabular-nums">{hours(master.available_minutes)}</td>
                <td className="py-1 pr-3 tabular-nums">{hours(master.booked_minutes)}</td>
                <td className="py-1 pr-3 tabular-nums">{master.load_percent == null ? '—' : `${master.load_percent}%`}</td>
                <td className="py-1 tabular-nums">{hours(master.outside_minutes)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="ui-card overflow-x-auto rounded-lg p-4">
          <table aria-label={t('staffLoad.byWeekday')} className="w-full text-left text-sm">
            <caption className="mb-2 text-left font-semibold">{t('staffLoad.byWeekday')}</caption>
            <tbody>
              {Array.from({ length: 7 }, (_, index) => (
                <tr key={index}><th className="py-1 pr-3 font-medium">{dayName(index)}</th>
                  <td className="py-1 tabular-nums">{share(sum(m => m.by_weekday, index))}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="ui-card overflow-x-auto rounded-lg p-4">
          <table aria-label={t('staffLoad.byHour')} className="w-full text-left text-sm">
            <caption className="mb-2 text-left font-semibold">{t('staffLoad.byHour')}</caption>
            <tbody>
              {workingHours.map(hour => (
                <tr key={hour}><th className="py-1 pr-3 font-medium tabular-nums">{`${String(hour).padStart(2, '0')}:00`}</th>
                  <td className="py-1 tabular-nums">{share(sum(m => m.by_hour, hour))}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
