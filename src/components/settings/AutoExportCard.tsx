import { useEffect, useId, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../../api/client'
import type { AutoExportOut as AutoExportState } from '../../api/types'
import { apiErrorMessage } from '../../api/errors'
import { INTL_LOCALE } from '../booking/intl'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Select from '../../ui/Select'

type Channel = AutoExportState['channel']

const KEY = ['auto-export']
// D10: 24, 12 and 6 hours are free; 4 hours and 15 minutes are paid and refused for now
const INTERVALS: { minutes: number; label: TranslationKey; paid: boolean }[] = [
  { minutes: 1440, label: 'autoExport.every24h', paid: false },
  { minutes: 720, label: 'autoExport.every12h', paid: false },
  { minutes: 360, label: 'autoExport.every6h', paid: false },
  { minutes: 240, label: 'autoExport.every4h', paid: true },
  { minutes: 15, label: 'autoExport.every15m', paid: true },
]

// Owner-only (D10): the salon's data as a zip to the owners on a schedule, by e-mail or the Xtrix bot.
export default function AutoExportCard() {
  const { t, locale } = useTranslation()
  const id = useId()
  const queryClient = useQueryClient()
  const { data } = useQuery<AutoExportState>({
    queryKey: KEY,
    queryFn: async () => (await api.get<AutoExportState>('/businesses/me/auto-export')).data,
  })
  const [enabled, setEnabled] = useState(false)
  const [minutes, setMinutes] = useState(1440)
  const [channel, setChannel] = useState<Channel>('email')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!data) return
    setEnabled(data.enabled)
    setMinutes(data.interval_minutes)
    setChannel(data.channel)
  }, [data])

  if (!data) return null
  const paid = INTERVALS.find(item => item.minutes === minutes)?.paid ?? false

  const save = async () => {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const { data: saved } = await api.put<AutoExportState>('/businesses/me/auto-export', {
        enabled, interval_minutes: minutes, channel })
      queryClient.setQueryData(KEY, saved)
      setMessage(t('autoExport.saved'))
    } catch (err) {
      setError(apiErrorMessage(err, t('autoExport.saveFailed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card id="settings-auto-export" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="mb-3 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('autoExport.title')}</h2>
      <p className="mb-4 text-xs leading-relaxed text-[var(--workspace-muted)]">{t('autoExport.description')}</p>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={enabled} onChange={event => setEnabled(event.target.checked)} />
        {t('autoExport.enable')}
      </label>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor={`${id}-interval`} className="mb-1.5 block text-xs font-medium">{t('autoExport.interval')}</label>
          <Select id={`${id}-interval`} value={minutes} onChange={event => setMinutes(Number(event.target.value))}>
            {INTERVALS.map(item => (
              <option key={item.minutes} value={item.minutes}>
                {t(item.label)}{item.paid ? ` (${t('autoExport.paid')})` : ''}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <label htmlFor={`${id}-channel`} className="mb-1.5 block text-xs font-medium">{t('autoExport.channel')}</label>
          <Select id={`${id}-channel`} value={channel} onChange={event => setChannel(event.target.value as Channel)}>
            <option value="email">{t('digest.channel_email')}</option>
            <option value="telegram">{t('digest.channel_telegram')}</option>
          </Select>
        </div>
        <Button onClick={() => void save()} disabled={busy || paid}>{t('autoExport.save')}</Button>
      </div>
      {paid && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{t('autoExport.paidRefused')}</p>}
      <p className="mt-2 text-xs text-[var(--workspace-muted)]">
        {t('autoExport.contents')}
        {channel === 'telegram' ? ` ${t('autoExport.telegramHint')}` : ''}
      </p>
      {!data.delivery_enabled && (
        <p className="mt-2 text-xs text-[var(--workspace-muted)]">{t('autoExport.notYet')}</p>
      )}
      {data.last_sent_at && (
        <p className="mt-2 text-xs text-[var(--workspace-muted)]">
          {t('autoExport.lastSent')} {new Date(data.last_sent_at).toLocaleString(INTL_LOCALE[locale])}
        </p>
      )}
      {message && <p role="status" className="mt-2 text-sm text-[var(--workspace-muted)]">{message}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
