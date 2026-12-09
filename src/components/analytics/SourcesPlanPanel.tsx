import { useEffect, useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useAuthStore } from '../../store/authStore'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import { formatCurrency, type Currency } from '../../utils/currency'

type Plan = Schema<'SalonPlanOut'>
type Sources = Schema<'SourceReportResponse'>

const percent = (fact: number, target: number | null | undefined) =>
  target ? `${Math.round((fact / target) * 100)}%` : '—'

// I5: the salon's plan for a month against the fact, and visits and revenue by where they came from.
export default function SourcesPlanPanel({ month, dateFrom, dateTo }: { month: string; dateFrom: string; dateTo: string }) {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const plan = useQuery<Plan>({
    queryKey: ['salon-plan', month],
    queryFn: async () => (await api.get<Plan>('/analytics/plan', { params: { month } })).data,
  })
  const sources = useQuery<Sources>({
    queryKey: ['visit-sources', dateFrom, dateTo],
    queryFn: async () => (await api.get<Sources>('/analytics/sources', { params: { date_from: dateFrom, date_to: dateTo } })).data,
  })
  const [revenue, setRevenue] = useState('')
  const [visits, setVisits] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!plan.data) return
    setRevenue(plan.data.revenue_target == null ? '' : String(Number(plan.data.revenue_target)))
    setVisits(plan.data.visits_target == null ? '' : String(plan.data.visits_target))
  }, [plan.data])

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api.put(`/analytics/plan/${month}`, {
        revenue_target: revenue.trim() ? revenue.trim() : null,
        visits_target: visits.trim() ? Number(visits) : null,
      })
      await queryClient.invalidateQueries({ queryKey: ['salon-plan', month] })
    } catch (err) {
      setError(apiErrorMessage(err, t('plan.failed')))
    } finally {
      setBusy(false)
    }
  }

  const money = (value: string | number, currency: string | null | undefined) =>
    formatCurrency(Number(value), (currency || 'EUR') as Currency)
  const sourceName = (source: string | null | undefined) =>
    t((source ? `sources.kind.${source}` : 'sources.kind.unknown') as TranslationKey)

  return (
    <div className="space-y-6">
      <Card className="p-5 sm:p-6">
        <section aria-label={t('plan.title')}>
          <h2 className="mb-3 text-[17px] font-semibold tracking-[-0.02em]">{t('plan.title')}</h2>
          {plan.data && (
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-[var(--workspace-muted)]">{t('plan.revenue')}</dt>
                <dd className="tabular-nums">
                  {money(plan.data.revenue_fact, plan.data.currency)}
                  {plan.data.revenue_target != null && ` / ${money(plan.data.revenue_target, plan.data.currency)}`}
                  {' · '}<span>{percent(Number(plan.data.revenue_fact), Number(plan.data.revenue_target ?? 0))}</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--workspace-muted)]">{t('plan.visits')}</dt>
                <dd className="tabular-nums">
                  {plan.data.visits_fact}{plan.data.visits_target != null && ` / ${plan.data.visits_target}`}
                  {' · '}<span>{percent(plan.data.visits_fact, plan.data.visits_target)}</span>
                </dd>
              </div>
              {plan.data.other_currency_visits > 0 && (
                <p className="text-xs text-[var(--workspace-muted)] sm:col-span-2">
                  {t('plan.otherCurrency').replace('{n}', String(plan.data.other_currency_visits))}
                </p>
              )}
            </dl>
          )}
          {user?.role === 'business_owner' && plan.data && (
            <form onSubmit={save} className="mt-4 flex flex-wrap items-end gap-3">
              <div className="grid gap-1">
                <label htmlFor="plan-revenue" className="text-sm">{t('plan.revenueTarget')}</label>
                <Input id="plan-revenue" inputMode="decimal" value={revenue} onChange={(e) => setRevenue(e.target.value)} />
              </div>
              <div className="grid gap-1">
                <label htmlFor="plan-visits" className="text-sm">{t('plan.visitsTarget')}</label>
                <Input id="plan-visits" inputMode="numeric" value={visits} onChange={(e) => setVisits(e.target.value)} />
              </div>
              <Button type="submit" disabled={busy}>{t('plan.save')}</Button>
            </form>
          )}
          {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
        </section>
      </Card>

      <Card className="overflow-x-auto p-5 sm:p-6">
        <table aria-label={t('sources.title')} className="w-full text-sm">
          <caption className="mb-3 text-left text-[17px] font-semibold tracking-[-0.02em]">{t('sources.title')}</caption>
          <thead>
            <tr className="text-left text-[var(--workspace-muted)]">
              <th className="pr-3">{t('sources.source')}</th>
              <th className="pr-3">{t('sources.campaign')}</th>
              <th className="pr-3 text-right">{t('sources.visits')}</th>
              <th className="pr-3 text-right">{t('sources.completed')}</th>
              <th className="pr-3 text-right">{t('sources.lost')}</th>
              <th className="text-right">{t('sources.revenue')}</th>
            </tr>
          </thead>
          <tbody>
            {(sources.data?.rows ?? []).map((row) => (
              <tr key={`${row.source}|${row.utm_source}|${row.utm_campaign}`}>
                <td className="pr-3">{sourceName(row.source)}</td>
                <td className="pr-3">{[row.utm_source, row.utm_campaign].filter(Boolean).join(' / ') || '—'}</td>
                <td className="pr-3 text-right tabular-nums">{row.visits}</td>
                <td className="pr-3 text-right tabular-nums">{row.completed}</td>
                <td className="pr-3 text-right tabular-nums">{row.lost}</td>
                <td className="text-right tabular-nums">
                  {!row.revenue?.length ? '—' : row.revenue.map((item) => (item.requires_review || item.amount == null
                    ? t('sources.review') : money(item.amount, item.currency))).join(' · ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
