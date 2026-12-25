import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { BusinessOut, Schema } from '../../api/types'
import { MY_BUSINESS_KEY, useMyBusiness } from '../../hooks/useMyBusiness'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import { SUPPORT_EMAIL } from '../../utils/support'

// Owner-only (R12): take everything and leave without asking support; closing waits 90 days and can be undone.
// The data is then archived; it is erased only at a written request.
type Subscription = Schema<'SubscriptionOut'>

export default function SalonExitCard() {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const { data: business } = useMyBusiness()
  const [asking, setAsking] = useState(false)
  const [typed, setTyped] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [ending, setEnding] = useState<Subscription | null>(null)
  const [renewed, setRenewed] = useState(false)

  if (!business) return null
  const due = business.deletion_scheduled_for
  const matches = typed.trim().toLowerCase() === business.name.trim().toLowerCase()

  const save = (data: BusinessOut) => queryClient.setQueryData(MY_BUSINESS_KEY, data)
  const run = async (action: () => Promise<void>, fallback: string) => {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(apiErrorMessage(err, fallback))
    } finally {
      setBusy(false)
    }
  }

  const download = () => run(async () => {
    const { data } = await api.get('/businesses/me/export', { responseType: 'blob' })
    const url = URL.createObjectURL(data as Blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `xtrix-salon-${business.id}.zip`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }, t('salonExit.exportFailed'))

  const remove = () => run(async () => {
    const { data } = await api.post<BusinessOut>('/businesses/me/deletion', { confirm_name: typed })
    save(data)
    setAsking(false)
    setTyped('')
  }, t('salonExit.deleteFailed'))

  const keep = () => run(async () => {
    const { data } = await api.delete<BusinessOut>('/businesses/me/deletion')
    save(data)
    // closing stopped the renewal; keeping the salon does not start charging again by itself (XT-1189)
    const { data: sub } = await api.get<Subscription | null>('/subscriptions/me').catch(() => ({ data: null }))
    setEnding(sub?.cancel_at_period_end && sub.current_period_end ? sub : null)
  }, t('salonExit.deleteFailed'))

  const renew = () => run(async () => {
    if (!ending) return
    await api.post(`/subscriptions/${ending.id}/reactivate`, {})
    setEnding(null)
    setRenewed(true)
    void queryClient.invalidateQueries({ queryKey: ['subscription'] })
  }, t('subscription.failed_reactivate'))

  return (
    <Card id="settings-leave" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="mb-3 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('salonExit.title')}</h2>
      <p className="mb-4 text-xs leading-relaxed text-[var(--workspace-muted)]">
        {t('salonExit.description')}{' '}
        <Link to="/app/subscription" className="underline">{t('salonExit.subscriptionLink')}</Link>
      </p>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => void download()} disabled={busy}>{t('salonExit.export')}</Button>
        {!due && !asking && (
          <Button variant="danger" onClick={() => setAsking(true)} disabled={busy}>{t('salonExit.delete')}</Button>
        )}
      </div>
      {!due && asking && (
        <div className="mt-4 space-y-2">
          <p className="text-sm">{t('salonExit.confirmText').replace('{email}', SUPPORT_EMAIL)}</p>
          <label htmlFor="salon-exit-name" className="block text-xs font-medium">{t('salonExit.typeName')}</label>
          <Input id="salon-exit-name" value={typed} onChange={event => setTyped(event.target.value)}
            placeholder={business.name} autoComplete="off" />
          <div className="flex gap-2">
            <Button variant="danger" onClick={() => void remove()} disabled={busy || !matches}>
              {t('salonExit.confirm')}
            </Button>
            <Button variant="quiet" onClick={() => { setAsking(false); setTyped('') }}>{t('salonExit.cancel')}</Button>
          </div>
        </div>
      )}
      {due && (
        <div role="status" className="mt-4 space-y-2 text-sm">
          <p>{t('salonExit.scheduled').replace('{date}', new Date(due).toLocaleDateString(locale))}</p>
          <Button onClick={() => void keep()} disabled={busy}>{t('salonExit.keep')}</Button>
        </div>
      )}
      {!due && ending?.current_period_end && (
        <div role="status" className="mt-4 space-y-2 text-sm">
          <p>{t('salonExit.notRenewing').replace('{date}', new Date(ending.current_period_end).toLocaleDateString(locale))}</p>
          <Button onClick={() => void renew()} disabled={busy}>{t('salonExit.keepRenewing')}</Button>
        </div>
      )}
      {!due && renewed && <p role="status" className="mt-4 text-sm">{t('salonExit.renewing')}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
