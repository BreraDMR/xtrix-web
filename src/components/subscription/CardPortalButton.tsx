import { useState } from 'react'

import api from '../../api/client'
import { apiErrorMessage, apiErrorStatus } from '../../api/errors'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'

// Change or remove the card in Stripe's customer portal without touching the account.
export default function CardPortalButton() {
  const { t } = useTranslation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const open = async () => {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<{ url: string }>('/subscriptions/billing-portal')
      window.location.assign(data.url)
    } catch (err) {
      const status = apiErrorStatus(err)
      setError(status === 404 ? t('subscription.portal.noCard')
        : status === 503 ? t('subscription.portal.unavailable')
          : apiErrorMessage(err, t('subscription.portal.failed')))
      setBusy(false)
    }
  }

  return (
    <div className="grid justify-items-end gap-1">
      <Button variant="secondary" onClick={open} disabled={busy}>{t('subscription.portal.open')}</Button>
      {error && <p role="alert" className="max-w-xs text-right text-xs text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
