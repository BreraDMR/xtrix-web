import { useEffect, useId, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { WebAnalyticsOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

const KEY = ['web-analytics']

// Owner-only (I5): the salon's own GA4 and Meta Pixel on its public booking page.
export default function WebAnalyticsCard() {
  const { t } = useTranslation()
  const id = useId()
  const queryClient = useQueryClient()
  const { data } = useQuery<WebAnalyticsOut>({
    queryKey: KEY,
    queryFn: async () => (await api.get<WebAnalyticsOut>('/businesses/me/web-analytics')).data,
  })
  const [enabled, setEnabled] = useState(false)
  const [ga4, setGa4] = useState('')
  const [pixel, setPixel] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!data) return
    setEnabled(data.enabled)
    setGa4(data.ga4_id ?? '')
    setPixel(data.meta_pixel_id ?? '')
  }, [data])

  if (!data) return null
  const save = async () => {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const { data: saved } = await api.put<WebAnalyticsOut>('/businesses/me/web-analytics', {
        enabled, ga4_id: ga4.trim() || null, meta_pixel_id: pixel.trim() || null })
      queryClient.setQueryData(KEY, saved)
      setMessage(t('webAnalytics.saved'))
    } catch (err) {
      setError(apiErrorMessage(err, t('webAnalytics.saveFailed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card id="settings-web-analytics" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="mb-3 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('webAnalytics.title')}</h2>
      <p className="mb-4 text-xs leading-relaxed text-[var(--workspace-muted)]">{t('webAnalytics.description')}</p>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={enabled} onChange={event => setEnabled(event.target.checked)} />
        {t('webAnalytics.enable')}
      </label>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor={`${id}-ga4`} className="mb-1.5 block text-xs font-medium">{t('webAnalytics.ga4')}</label>
          <input id={`${id}-ga4`} className="ui-input" value={ga4} placeholder="G-XXXXXXXXXX" maxLength={20}
            onChange={event => setGa4(event.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-pixel`} className="mb-1.5 block text-xs font-medium">{t('webAnalytics.pixel')}</label>
          <input id={`${id}-pixel`} className="ui-input" value={pixel} inputMode="numeric" maxLength={20}
            onChange={event => setPixel(event.target.value)} />
        </div>
        <Button onClick={() => void save()} disabled={busy}>{t('webAnalytics.save')}</Button>
      </div>
      <p className="mt-2 text-xs text-[var(--workspace-muted)]">{t('webAnalytics.consentNote')}</p>
      {message && <p role="status" className="mt-2 text-sm text-[var(--workspace-muted)]">{message}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
