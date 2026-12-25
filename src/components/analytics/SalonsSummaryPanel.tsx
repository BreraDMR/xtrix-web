import { useQuery } from '@tanstack/react-query'
import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import { formatMoney } from '../../utils/currency'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'

type Report = Schema<'SalonsSummaryResponse'>
type Numbers = Report['totals']

const MAX_DAYS = 366

// the api takes at most 366 days: a longer period keeps its end
function lastDays(dateFrom: string, dateTo: string): { from: string; to: string; cut: boolean } {
  const end = new Date(`${dateTo}T00:00:00Z`)
  const earliest = new Date(end.getTime() - MAX_DAYS * 86_400_000).toISOString().slice(0, 10)
  return dateFrom < earliest ? { from: earliest, to: dateTo, cut: true } : { from: dateFrom, to: dateTo, cut: false }
}

const money = (rows: Numbers['revenue']) => rows.length
  ? rows.map(row => formatMoney(Number(row.amount), row.currency)).join(', ') : '—'

/** R25 (I2): every salon of the owner for the same days, each in its own time zone; currencies never mixed. */
export default function SalonsSummaryPanel({ dateFrom, dateTo }: { dateFrom: string; dateTo: string }) {
  const { t } = useTranslation()
  const period = lastDays(dateFrom, dateTo)
  const report = useQuery({
    queryKey: ['salons-summary', period.from, period.to],
    queryFn: async () => (await api.get<Report>('/analytics/salons-summary', { params: { date_from: period.from, date_to: period.to } })).data,
  })
  if (report.isError) return <QueryError retry={() => void report.refetch()} />
  if (!report.data) return <LoadingSpinner />
  const row = (key: string, name: string, numbers: Numbers, strong = false) => (
    <tr key={key} className={strong ? 'font-semibold' : undefined}>
      <th scope="row" className="py-1 pr-3 text-left font-medium">{name}</th>
      <td className="py-1 pr-3 tabular-nums">{numbers.visits.total}</td>
      <td className="py-1 pr-3 tabular-nums">{numbers.visits.completed}</td>
      <td className="py-1 pr-3 tabular-nums">{numbers.visits.no_show}</td>
      <td className="py-1 pr-3 tabular-nums">{numbers.visits.cancelled}</td>
      <td className="py-1 pr-3 tabular-nums">{money(numbers.revenue)}</td>
      <td className="py-1 tabular-nums">{numbers.new_clients}</td>
    </tr>
  )
  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--workspace-muted)]">
        {t('salonsSummary.hint')}{period.cut ? ` ${t('salonsSummary.cut')}` : ''}
      </p>
      <div className="ui-card overflow-x-auto rounded-lg p-4">
        <table aria-label={t('salonsSummary.tab')} className="w-full text-left text-sm">
          <thead className="text-xs text-[var(--workspace-muted)]">
            <tr>
              <th className="py-1 pr-3 font-medium">{t('salonsSummary.salon')}</th>
              <th className="py-1 pr-3 font-medium">{t('salonsSummary.visits')}</th>
              <th className="py-1 pr-3 font-medium">{t('salonsSummary.completed')}</th>
              <th className="py-1 pr-3 font-medium">{t('salonsSummary.noShows')}</th>
              <th className="py-1 pr-3 font-medium">{t('salonsSummary.cancelled')}</th>
              <th className="py-1 pr-3 font-medium">{t('salonsSummary.revenue')}</th>
              <th className="py-1 font-medium">{t('salonsSummary.newClients')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--workspace-line)]">
            {report.data.salons.map(salon => row(String(salon.id), salon.name, salon))}
            {row('total', t('salonsSummary.total'), report.data.totals, true)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
