import { LuChartColumn, LuTrophy } from 'react-icons/lu'
import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import api from '../../api/client'
import { allPages } from '../../api/allPages'
import type { Schema, VisitOut } from '../../api/types'
import { useAuthStore } from '../../store/authStore'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useTranslation } from '../../hooks/useTranslation'
import { useBusinessCurrency } from '../../hooks/useBusinessCurrency'
import { formatCurrency } from '../../utils/currency'
import { zonedDayKey, zonedWallTimeToIso } from '../../utils/dates'
import Card from '../../ui/Card'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'

// total integer cents split by weights (equal parts when they carry nothing); the parts add up exactly,
// as the api's money_slices.split_cents
function splitCents(total: number, weights: (number | null | undefined)[]): number[] {
  let parts = weights.map((weight) => Math.max(Number(weight) || 0, 0))
  if (!parts.some(Boolean)) parts = parts.map(() => 1)
  const whole = parts.reduce((sum, weight) => sum + weight, 0)
  const exact = parts.map((weight) => total * weight / whole)
  const floors = exact.map(Math.floor)
  const order = exact.map((_, index) => index).sort((a, b) => (exact[b] - floors[b]) - (exact[a] - floors[a]) || a - b)
  for (const index of order.slice(0, total - floors.reduce((sum, value) => sum + value, 0))) floors[index] += 1
  return floors
}

const addDays = (dayKey: string, days: number) => {
  const [year, month, day] = dayKey.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10)
}

// Monday-to-Sunday load of the business week and the services that filled it.
export default function WeekOverview({ timeZone }: { timeZone: string }) {
  const { t, locale } = useTranslation()
  const currency = useBusinessCurrency()
  const { user, token, sessionRevision } = useAuthStore()
  const localeTag = locale === 'cs' ? 'cs-CZ' : locale === 'ru' ? 'ru-RU' : 'en-GB'
  // on a phone a bar is ~35px wide, so "Wednesday" runs into its neighbours - use "Wed" there
  const phone = useMediaQuery('(max-width: 639px)')

  const todayKey = zonedDayKey(new Date(), timeZone)
  const days = useMemo(() => {
    const [year, month, day] = todayKey.split('-').map(Number)
    const weekday = (new Date(Date.UTC(year, month - 1, day)).getUTCDay() + 6) % 7
    const monday = addDays(todayKey, -weekday)
    return Array.from({ length: 7 }, (_, index) => addDays(monday, index))
  }, [todayKey])

  const range = useMemo(() => ({
    dateFrom: zonedWallTimeToIso(days[0], '00:00', timeZone),
    dateTo: new Date(Date.parse(zonedWallTimeToIso(addDays(days[6], 1), '00:00', timeZone)) - 1).toISOString(),
  }), [days, timeZone])

  const visits = useQuery({
    queryKey: ['visits', 'week-overview', sessionRevision, user?.id, user?.business_id, timeZone, range.dateFrom, range.dateTo],
    enabled: !!token && !!user,
    retry: false,
    queryFn: ({ signal }) => allPages<VisitOut>(async page => (await api.get<Schema<'PaginatedResponse_VisitOut_'>>('/visits/', {
      params: { page, per_page: 100, date_from: range.dateFrom, date_to: range.dateTo, sort_by: 'date_start', sort_order: 'asc' },
      signal,
    })).data),
  })

  const { occupancy, topServices } = useMemo(() => {
    const counts = new Map<string, number>()
    // revenue null = no amount this person may see (hidden amounts come as a null price, not as zero)
    const services = new Map<string, { count: number; revenue: number | null }>()
    for (const visit of visits.data ?? []) {
      if (visit.status === 'cancelled') continue
      const key = zonedDayKey(new Date(visit.date_start), timeZone)
      counts.set(key, (counts.get(key) ?? 0) + 1)
      // XT-1198: a visit of several services counts once for each of them, its price split by the items' prices
      // (the api analytics do the same, XT-1163); a visit without items counts for its service
      const lines = visit.items?.length ? visit.items.map((item) => ({ name: item.service_name || visit.service_name || '—', price: item.price }))
        : [{ name: visit.service_name || '—', price: null }]
      // XT-1162: a no-show earns nothing; a hidden price is left out rather than counted as 0
      const earned = visit.price == null ? null : visit.status === 'no_show' ? 0 : Number(visit.price) || 0
      const shares = earned == null ? null : splitCents(Math.round(earned * 100), lines.map((line) => line.price))
      const counted = new Set<string>()
      lines.forEach((line, index) => {
        const entry = services.get(line.name) ?? { count: 0, revenue: null }
        if (!counted.has(line.name)) entry.count += 1
        counted.add(line.name)
        if (shares) entry.revenue = (entry.revenue ?? 0) + shares[index] / 100
        services.set(line.name, entry)
      })
    }
    const max = Math.max(1, ...counts.values())
    return {
      occupancy: days.map((day) => {
        const date = new Date(`${day}T12:00:00Z`)
        const count = counts.get(day) ?? 0
        return {
          key: day,
          day: new Intl.DateTimeFormat(localeTag, { weekday: phone ? 'short' : 'long', timeZone: 'UTC' }).format(date),
          date: new Intl.DateTimeFormat(localeTag, { day: '2-digit', month: '2-digit', timeZone: 'UTC' }).format(date),
          value: Math.round((count / max) * 100),
          count,
        }
      }),
      topServices: [...services.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 5)
        .map(([name, entry]) => ({ name, ...entry })),
    }
  }, [visits.data, days, timeZone, localeTag, phone])

  return <section aria-labelledby="week-overview-title" className="mt-12">
    <h2 id="week-overview-title" className="mb-4 text-[20px] font-semibold tracking-[-0.02em]">{t('dashboard.thisWeek')}</h2>
    <div className="grid gap-5 xl:grid-cols-[2.2fr_1fr]">
      {/* min-w-0: the chart measures itself from the card, a grid item would grow to the chart instead */}
      <Card className="min-w-0 p-7">
        <h3 className="x-stat-label"><span className="x-icon" aria-hidden="true"><LuChartColumn /></span>{t('dashboard.occupancy')}</h3>
        {visits.isPending ? <LoadingSpinner size="sm" /> : visits.isError ? <QueryError retry={visits.refetch} /> :
          <div className="mt-4 h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occupancy} margin={{ top: 10, right: 6, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="x-bar-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="var(--chart-1)" />
                    <stop offset="1" stopColor="var(--chart-2)" />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--workspace-line)" strokeDasharray="0" />
                <XAxis dataKey="key" axisLine={false} tickLine={false} interval={0} height={34}
                  tick={({ x, y, index }: { x: number; y: number; index: number }) => (
                    <g transform={`translate(${x},${y + 8})`}>
                      <text textAnchor="middle" fill="var(--chart-axis)" fontSize={10.5} fontFamily="-apple-system, BlinkMacSystemFont, 'Inter Variable', Inter, sans-serif">
                        <tspan x={0} dy={0} style={{ textTransform: 'capitalize' }}>{occupancy[index]?.day}</tspan>
                        <tspan x={0} dy={12}>{occupancy[index]?.date}</tspan>
                      </text>
                    </g>
                  )} />
                <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(value) => `${value}%`}
                  axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-axis-soft)', fontSize: 10 }} />
                <Tooltip cursor={{ fill: 'var(--workspace-hover)' }}
                  contentStyle={{ borderRadius: 12, border: '1px solid var(--workspace-card-border)', boxShadow: '0 8px 24px rgba(0,0,0,.08)', fontSize: 12, background: 'var(--chart-tooltip-bg)', color: 'var(--workspace-ink)' }}
                  labelFormatter={(_label, payload) => payload?.[0]?.payload ? `${payload[0].payload.day} ${payload[0].payload.date}` : ''}
                  formatter={(_value, _name, item) => [`${item.payload.count} ${t('dashboard.visitsCount')}`, '']} />
                <Bar dataKey="value" barSize={28} minPointSize={3} radius={[8, 8, 8, 8]} isAnimationActive={false}>
                  {occupancy.map((entry) => <Cell key={entry.key} fill={entry.key === todayKey ? 'url(#x-bar-gradient)' : 'var(--chart-track)'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>}
      </Card>
      <Card className="min-w-0 p-7">
        <h3 className="x-stat-label"><span className="x-icon" aria-hidden="true"><LuTrophy /></span>{t('dashboard.topThisWeek')}</h3>
        {visits.isPending ? <LoadingSpinner size="sm" /> : visits.isError ? <QueryError retry={visits.refetch} /> :
          topServices.length === 0 ? <p className="mt-4 text-[13px] font-semibold text-[var(--workspace-muted)]">{t('dashboard.noVisitsThisWeek')}</p> :
            <ol className="mt-5 divide-y divide-[var(--workspace-line)]">
              {topServices.map((service, index) => <li key={service.name} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums ${index ? 'bg-[var(--workspace-fill)] text-[var(--workspace-muted)]' : 'text-white'}`} style={index ? undefined : { background: 'var(--x-gradient-diag)' }}>{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium tracking-[-0.01em]">{service.name}</p>
                  <p className="text-xs text-[var(--workspace-muted)] tabular-nums">{service.count} {t('dashboard.visitsCount')}</p>
                </div>
                {service.revenue != null && <span className="text-[13.5px] font-medium tabular-nums">{formatCurrency(service.revenue, currency)}</span>}
              </li>)}
            </ol>}
      </Card>
    </div>
  </section>
}
