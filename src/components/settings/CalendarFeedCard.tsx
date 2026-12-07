import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

const FEED_KEY = ['calendar-feed'] as const

// H2: the user's visits as a calendar link for Google or Apple calendar. The link is shown once
// (the server keeps only its digest); a new one replaces it, "Turn off" stops it.
export default function CalendarFeedCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const status = useQuery<Schema<'CalendarFeedOut'>>({
    queryKey: FEED_KEY,
    queryFn: async () => (await api.get<Schema<'CalendarFeedOut'>>('/users/me/calendar-feed')).data,
    retry: false,
  })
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
      await queryClient.invalidateQueries({ queryKey: FEED_KEY })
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
    <Card className="p-5">
      <h2 className="text-base font-semibold">{t('settings.calendar.title')}</h2>
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('settings.calendar.hint')}</p>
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
