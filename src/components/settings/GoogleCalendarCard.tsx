import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { GOOGLE_CALENDAR_KEY, useGoogleCalendar } from '../../hooks/useGoogleCalendar'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

// H3: the master's visits written into a separate "Xtrix" calendar in their Google account, one way.
// Without a Google client on the server (available: false) the card is not shown at all.
export default function GoogleCalendarCard() {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const status = useGoogleCalendar()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!status.data?.available) return null
  const { connected, connected_at: since, status: linkStatus } = status.data

  const connect = async () => {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Schema<'GoogleCalendarConnectOut'>>('/users/me/google-calendar/connect')
      // the Google consent page; it sends the master back to /app/settings/google-calendar
      window.location.assign(data.url)
    } catch (err) {
      setError(apiErrorMessage(err, t('settings.googleCalendar.failed')))
      setBusy(false)
    }
  }
  const disconnect = async () => {
    setBusy(true)
    setError('')
    try {
      await api.delete('/users/me/google-calendar')
      await queryClient.invalidateQueries({ queryKey: GOOGLE_CALENDAR_KEY })
    } catch (err) {
      setError(apiErrorMessage(err, t('settings.googleCalendar.failed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card id="settings-google-calendar" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-3">{t('settings.googleCalendar.title')}</h2>
      <p className="text-xs leading-relaxed text-[var(--workspace-muted)]">{t('settings.googleCalendar.hint')}</p>
      {connected && since && (
        <p className="mt-3 text-sm text-[var(--workspace-ink)]">
          {t('settings.googleCalendar.since').replace('{date}', new Date(since).toLocaleDateString(locale, { dateStyle: 'medium' }))}
        </p>
      )}
      {!connected && linkStatus === 'revoked' && (
        <p className="mt-3 text-sm text-[var(--tint-amber-ink)]">{t('settings.googleCalendar.revoked')}</p>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {connected
          ? <Button variant="secondary" disabled={busy} onClick={() => void disconnect()}>{t('settings.googleCalendar.disconnect')}</Button>
          : <Button disabled={busy} onClick={() => void connect()}>{t('settings.googleCalendar.connect')}</Button>}
      </div>
    </Card>
  )
}
