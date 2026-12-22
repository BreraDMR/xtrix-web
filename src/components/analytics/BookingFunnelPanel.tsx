import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Card from '../../ui/Card'

type Funnel = Schema<'BookingFunnelResponse'>
type Counts = Schema<'FunnelCounts'>

const STEPS = ['opened', 'service', 'time', 'booked'] as const

const share = (part: number, opened: number) => (opened ? `${Math.round((part / opened) * 100)}%` : '—')

// R20: how far guests get on the online booking page, by link source and by salon-local day.
export default function BookingFunnelPanel({ dateFrom, dateTo }: { dateFrom: string; dateTo: string }) {
  const { t } = useTranslation()
  const funnel = useQuery<Funnel>({
    queryKey: ['booking-funnel', dateFrom, dateTo],
    queryFn: async () => (await api.get<Funnel>('/analytics/booking-funnel', { params: { date_from: dateFrom, date_to: dateTo } })).data,
  })
  const stepName = (step: (typeof STEPS)[number]) => t(`funnel.${step}` as TranslationKey)
  const totals = funnel.data?.totals

  const row = (key: string, label: string, counts: Counts) => (
    <tr key={key}>
      <td className="pr-3">{label}</td>
      {STEPS.map((step) => (
        <td key={step} className="pr-3 text-right tabular-nums">{counts[step] ?? 0}</td>
      ))}
      <td className="text-right tabular-nums">{share(counts.booked ?? 0, counts.opened ?? 0)}</td>
    </tr>
  )
  const head = (first: string) => (
    <thead>
      <tr className="text-left text-[var(--workspace-muted)]">
        <th className="pr-3">{first}</th>
        {STEPS.map((step) => <th key={step} className="pr-3 text-right">{stepName(step)}</th>)}
        <th className="text-right">%</th>
      </tr>
    </thead>
  )

  return (
    <Card className="space-y-5 p-5 sm:p-6">
      <section aria-label={t('funnel.title')}>
        <h2 className="text-[17px] font-semibold tracking-[-0.02em]">{t('funnel.title')}</h2>
        <p className="mb-3 text-sm text-[var(--workspace-muted)]">{t('funnel.hint')}</p>
        {totals && (totals.opened ?? 0) === 0 ? (
          <p className="text-sm">{t('funnel.empty')}</p>
        ) : totals && (
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step}>
                <dt className="text-sm text-[var(--workspace-muted)]">{stepName(step)}</dt>
                <dd className="tabular-nums">
                  <span className="text-lg font-semibold">{totals[step] ?? 0}</span>
                  {step !== 'opened' && <span className="ml-2 text-sm">{share(totals[step] ?? 0, totals.opened ?? 0)}</span>}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      {totals && (totals.opened ?? 0) > 0 && (
        <>
          <div className="overflow-x-auto">
            <table aria-label={t('funnel.bySource')} className="w-full text-sm">
              <caption className="mb-2 text-left font-semibold">{t('funnel.bySource')}</caption>
              {head(t('funnel.source'))}
              <tbody>
                {(funnel.data?.sources ?? []).map((item) => row(item.source || '-', item.source || t('funnel.direct'), item))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto">
            <table aria-label={t('funnel.byDay')} className="w-full text-sm">
              <caption className="mb-2 text-left font-semibold">{t('funnel.byDay')}</caption>
              {head(t('funnel.day'))}
              <tbody>
                {(funnel.data?.days ?? []).map((item) => row(item.day, item.day, item))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Card>
  )
}
