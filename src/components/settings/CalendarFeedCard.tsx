import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { CALENDAR_FEED_KEY, useCalendarFeed } from '../../hooks/useCalendarFeed'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

// H2: the user's visits as a calendar link for Google or Apple calendar. The link is shown once
// (the server keeps only its digest); a new one replaces it, "Turn off" stops it.
export default function CalendarFeedCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const status = useCalendarFeed()
  const [link, setLink] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!status.data) return null
  const active = status.data.active || Boolean(link)

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try {
      await action()
      await queryClient.invalidateQueries({ queryKey: CALENDAR_FEED_KEY })
    } catch (err) {
      setError(apiErrorMessage(err, t('settings.calendar.failed')))
    } finally {
      setBusy(false)
    }
  }
  const make = () => run(async () => {
    setLink((await api.post<Schema<'CalendarFeedLinkOut'>>('/users/me/calendar-feed')).data.url)
  })
  const off = () => run(async () => {
    await api.delete('/users/me/calendar-feed')
    setLink(null)
  })

  return (
    <Card id="settings-calendar" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-3">{t('settings.calendar.title')}</h2>
      <p className="text-xs leading-relaxed text-[var(--workspace-muted)]">{t('settings.calendar.hint')}</p>
      {link && (
        <div className="mt-3">
          <label htmlFor="calendar-feed-url" className="mb-1 block text-sm font-medium">{t('settings.calendar.copy')}</label>
          <input id="calendar-feed-url" readOnly value={link} className="ui-input w-full font-mono text-xs"
            onFocus={(event) => event.currentTarget.select()} />
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {active ? (
          <>
            <Button variant="secondary" disabled={busy} onClick={() => void make()}>{t('settings.calendar.rotate')}</Button>
            <Button variant="secondary" disabled={busy} onClick={() => void off()}>{t('settings.calendar.off')}</Button>
          </>
        ) : (
          <Button disabled={busy} onClick={() => void make()}>{t('settings.calendar.create')}</Button>
        )}
      </div>
    </Card>
  )
}
