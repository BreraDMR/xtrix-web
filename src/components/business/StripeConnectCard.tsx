import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import StatusBadge from '../../ui/StatusBadge'

type Status = Schema<'PaymentConnectStatusOut'>

// The salon's own Stripe account: client deposits are paid into it. Onboarding happens on Stripe's pages.
export default function StripeConnectCard() {
  const { t } = useTranslation()
  const status = useQuery<Status>({
    queryKey: ['payments-connect'],
    queryFn: async () => (await api.get<Status>('/payments/connect')).data,
    retry: false,
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!status.data?.available) return null
  const current = status.data

  const onboard = async () => {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Schema<'PaymentConnectLinkOut'>>('/payments/connect/onboarding')
      window.location.assign(data.url)
    } catch (err) {
      setError(apiErrorMessage(err, t('payments.connect.failed')))
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('payments.connect.title')}</h2>
        {current.charges_enabled && <StatusBadge tone="success" dot>{t('payments.connect.on')}</StatusBadge>}
      </div>
      {current.charges_enabled ? (
        <p className="text-sm text-[var(--workspace-muted)]">{t('payments.connect.ready')}</p>
      ) : (
        <div className="grid max-w-xl gap-3">
          <p className="text-sm text-[var(--workspace-muted)]">
            {current.details_submitted ? t('payments.connect.pending') : t('payments.connect.hint')}
          </p>
          <div>
            <Button disabled={busy} onClick={onboard}>
              {current.details_submitted ? t('payments.connect.continue') : t('payments.connect.start')}
            </Button>
          </div>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
