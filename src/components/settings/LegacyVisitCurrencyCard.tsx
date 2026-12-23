import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorCode, apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import { CURRENCIES } from '../../utils/currency'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

type Preview = Schema<'LegacyVisitCurrencyOut'>

// W85: visits saved before visits kept their own currency have none, so reports by currency skip their money
// and no exact payment can be written on them. The owner says once what those were; only the previewed rows
// get it (expected_count), and a count that changed in between is refused. Hidden for everyone else (403)
// and when there is nothing to state.
export default function LegacyVisitCurrencyCard() {
  const { t, locale } = useTranslation()
  const preview = useQuery<Preview | null>({
    queryKey: ['legacy-visit-currency'],
    queryFn: async () => {
      try {
        return (await api.get<Preview>('/businesses/me/legacy-visit-currency')).data
      } catch {
        return null
      }
    },
    retry: false,
  })
  const [currency, setCurrency] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState<{ currency: string; count: number } | null>(null)

  const data = preview.data
  if (done) {
    return (
      <Card id="settings-legacy-currency" className="scroll-mt-6 p-5 sm:p-6">
        <p className="text-sm text-[var(--tint-green-ink)]">
          {t('settings.legacyCurrency.done').replace('{count}', String(done.count)).replace('{currency}', done.currency)}
        </p>
      </Card>
    )
  }
  if (!data || data.unknown_visits <= 0) return null
  const chosen = currency || data.business_currency || CURRENCIES[0]
  const day = (value?: string | null) => (value ? new Date(value).toLocaleDateString(locale, { dateStyle: 'medium' }) : '—')

  const confirm = async () => {
    setBusy(true)
    setError('')
    try {
      const { data: result } = await api.post<Schema<'LegacyVisitCurrencyConfirmOut'>>('/businesses/me/legacy-visit-currency/confirm', {
        currency: chosen, expected_count: data.unknown_visits,
      })
      setDone({ currency: result.currency, count: result.updated_visits })
      await preview.refetch()
    } catch (err) {
      setError(apiErrorMessage(err, t('settings.legacyCurrency.failed')))
      // someone saved or imported visits in between: show the new count to confirm again
      if (apiErrorCode(err) === 'legacy_currency_count_changed') await preview.refetch()
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card id="settings-legacy-currency" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-3">{t('settings.legacyCurrency.title')}</h2>
      <div className="grid max-w-md gap-3">
        <p className="text-sm text-[var(--workspace-ink)]">
          {t('settings.legacyCurrency.count')
            .replace('{count}', String(data.unknown_visits))
            .replace('{from}', day(data.first_visit_at))
            .replace('{to}', day(data.last_visit_at))}
        </p>
        <p className="text-sm text-[var(--workspace-muted)]">{t('settings.legacyCurrency.hint')}</p>
        <div className="grid gap-1">
          <label htmlFor="legacy-visit-currency" className="text-sm font-medium text-[var(--workspace-ink)]">{t('settings.legacyCurrency.label')}</label>
          <select id="legacy-visit-currency" value={chosen} onChange={(e) => setCurrency(e.target.value)} className="ui-input w-40">
            {CURRENCIES.map((code) => <option key={code} value={code}>{code}</option>)}
          </select>
        </div>
        <div>
          <Button type="button" disabled={busy} onClick={() => void confirm()}>{t('settings.legacyCurrency.confirm')}</Button>
        </div>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
