import { useEffect, useId, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { BusinessOut } from '../../api/types'
import { MY_BUSINESS_KEY, useMyBusiness } from '../../hooks/useMyBusiness'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Select from '../../ui/Select'

type Channel = 'email' | 'telegram'

// Owner-only (R11): one message a morning - today's visits, yesterday's no-shows and revenue, low stock, failed messages.
export default function MorningDigestCard() {
  const { t } = useTranslation()
  const id = useId()
  const queryClient = useQueryClient()
  const { data: business } = useMyBusiness()
  const [enabled, setEnabled] = useState(false)
  const [hour, setHour] = useState(8)
  const [channel, setChannel] = useState<Channel>('email')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!business) return
    setEnabled(!!business.morning_digest_enabled)
    setHour(business.morning_digest_hour ?? 8)
    setChannel((business.morning_digest_channel as Channel) ?? 'email')
  }, [business])

  if (!business) return null
  const save = async () => {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const { data } = await api.put<BusinessOut>(`/businesses/${business.id}`, {
        morning_digest_enabled: enabled, morning_digest_hour: hour, morning_digest_channel: channel })
      queryClient.setQueryData(MY_BUSINESS_KEY, data)
      setMessage(t('digest.saved'))
    } catch (err) {
      setError(apiErrorMessage(err, t('digest.saveFailed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card id="settings-digest" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="mb-3 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('digest.title')}</h2>
      <p className="mb-4 text-xs leading-relaxed text-[var(--workspace-muted)]">{t('digest.description')}</p>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={enabled} onChange={event => setEnabled(event.target.checked)} />
        {t('digest.enable')}
      </label>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor={`${id}-hour`} className="mb-1.5 block text-xs font-medium">{t('digest.hour')}</label>
          <Select id={`${id}-hour`} value={hour} onChange={event => setHour(Number(event.target.value))}>
            {Array.from({ length: 24 }, (_, value) => (
              <option key={value} value={value}>{`${String(value).padStart(2, '0')}:00`}</option>
            ))}
          </Select>
        </div>
        <div>
          <label htmlFor={`${id}-channel`} className="mb-1.5 block text-xs font-medium">{t('digest.channel')}</label>
          <Select id={`${id}-channel`} value={channel} onChange={event => setChannel(event.target.value as Channel)}>
            <option value="email">{t('digest.channel_email')}</option>
            <option value="telegram">{t('digest.channel_telegram')}</option>
          </Select>
        </div>
        <Button onClick={() => void save()} disabled={busy}>{t('digest.save')}</Button>
      </div>
      <p className="mt-2 text-xs text-[var(--workspace-muted)]">
        {t('digest.timezone').replace('{zone}', business.timezone || 'UTC')}
        {channel === 'telegram' ? ` ${t('digest.telegram_hint')}` : ''}
      </p>
      {message && <p role="status" className="mt-2 text-sm text-[var(--workspace-muted)]">{message}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
