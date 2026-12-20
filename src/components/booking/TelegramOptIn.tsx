import { useState } from 'react'
import { LuSend } from 'react-icons/lu'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'

// Offered on /manage when the salon has its own Telegram bot. The link is one-time and made on
// click, so a page left open doesn't keep a usable link in the address bar or history.
export default function TelegramOptIn({ manageToken }: { manageToken: string }) {
  const { t } = useTranslation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const open = async () => {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Schema<'PublicTelegramLinkOut'>>(
        '/public/booking-management/telegram', undefined, { headers: { 'X-Booking-Token': manageToken } })
      window.location.assign(data.url)
    } catch (err) {
      setError(apiErrorMessage(err, t('bookingManage.telegram.failed')))
      setBusy(false)
    }
  }

  return <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--workspace-accent-soft)] p-4">
    <span className="x-icon" aria-hidden="true"><LuSend /></span>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold text-[var(--workspace-ink)]">{t('bookingManage.telegram.title')}</p>
      <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--workspace-muted)]">{t('bookingManage.telegram.text')}</p>
      {error && <p role="alert" className="mt-1 text-[13px] text-[var(--tint-red-ink)]">{error}</p>}
    </div>
    <Button disabled={busy} onClick={open}>{t('bookingManage.telegram.action')}</Button>
  </div>
}
