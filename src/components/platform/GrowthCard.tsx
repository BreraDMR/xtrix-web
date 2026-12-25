import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Card from '../../ui/Card'
import { formatMoney } from '../../utils/currency'
import QueryError from '../QueryError'

type Growth = Schema<'PlatformGrowthOut'>

const day = (iso: string) => iso.split('-').reverse().slice(0, 2).join('.')
const percent = (rate: number) => `${Math.round(rate * 100)}%`

// How the platform grows in the period: new salons, trials that started paying, revenue, churn.
// Revenue stays per currency: amounts in different currencies are never added up.
export default function GrowthCard({ days }: { days: number }) {
  const { t } = useTranslation()
  const growth = useQuery<Growth>({
    queryKey: ['platform-growth', days],
    queryFn: async () => (await api.get<Growth>('/platform/growth', { params: { days } })).data,
  })

  if (growth.isError) return <QueryError retry={() => growth.refetch()} />
  const g = growth.data
  if (!g) return null

  const conversion = g.conversion_rate == null
    ? '—'
    : `${t('platform.growth.of').replace('{n}', String(g.trials_converted)).replace('{total}', String(g.trials_ended))} (${percent(g.conversion_rate)})`
  const churn = g.churn_rate == null ? '—' : `${g.churned} (${percent(g.churn_rate)})`

  return (
    <Card className="p-5">
      <section aria-label={t('platform.growth.title')}>
        <h2 className="text-base font-semibold text-[var(--workspace-ink)]">{t('platform.growth.title')}</h2>
        <dl className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {([
            ['platform.growth.signups', String(g.signups_total)],
            ['platform.growth.trials', String(g.trials_started)],
            ['platform.growth.conversion', conversion],
            ['platform.growth.paying', String(g.active_paying)],
            ['platform.growth.churn', churn],
          ] as [TranslationKey, string][]).map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-[var(--workspace-muted)]">{t(label)}</dt>
              <dd className="mt-1 text-lg font-semibold text-[var(--workspace-ink)]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-xs text-[var(--workspace-muted)]">{t('platform.growth.revenue')}</h3>
            {g.revenue.length === 0
              ? <p className="mt-1 text-sm text-[var(--workspace-ink)]">—</p>
              : (
                <ul className="mt-1 space-y-0.5 text-sm font-semibold text-[var(--workspace-ink)]">
                  {g.revenue.map((row) => <li key={row.currency}>{formatMoney(Number(row.amount), row.currency)}</li>)}
                </ul>
              )}
          </div>
          <div>
            <h3 id="platform-signups-by-day" className="text-xs text-[var(--workspace-muted)]">{t('platform.growth.byDay')}</h3>
            {g.signups.length === 0
              ? <p className="mt-1 text-sm text-[var(--workspace-ink)]">—</p>
              : (
                <ul aria-labelledby="platform-signups-by-day" className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-sm text-[var(--workspace-ink)]">
                  {g.signups.map((row) => <li key={row.day}><span className="text-[var(--workspace-muted)]">{day(row.day)}</span> {row.salons}</li>)}
                </ul>
              )}
          </div>
        </div>
        <p className="mt-3 text-xs text-[var(--workspace-muted)]">{t('platform.growth.hint')}</p>
      </section>
    </Card>
  )
}
