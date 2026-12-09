import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage, apiErrorStatus } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'

type Issued = Schema<'BankTransferOut'>

const day = (iso: string) => iso.split('-').reverse().join('.')

// Paying the plan by bank transfer against an invoice. The plan works until the invoice is due; the CRM
// turns read-only after that until the platform sees the money.
export default function BankTransferButton({ planId, disabled }: { planId: number; disabled?: boolean }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [busy, setBusy] = useState(false)
  const [issued, setIssued] = useState<Issued | null>(null)
  const [error, setError] = useState('')

  const ask = async () => {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Issued>('/subscriptions/bank-transfer', { plan_id: planId })
      setIssued(data)
      await queryClient.invalidateQueries({ queryKey: ['subscription-invoices'] })
    } catch (err) {
      const status = apiErrorStatus(err)
      setError(status === 409 ? t('subscription.bankTransfer.openInvoice')
        : status === 503 ? t('subscription.bankTransfer.unavailable')
          : apiErrorMessage(err, t('subscription.bankTransfer.failed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mt-2">
      <Button variant="quiet" className="w-full" disabled={busy || disabled} onClick={ask}>
        {t('subscription.bankTransfer.ask')}
      </Button>
      {issued && (
        <div role="status" className="mt-2 grid gap-1 text-sm text-[var(--workspace-ink)]">
          <p>{t('subscription.bankTransfer.issued')}</p>
          <p>{t('subscription.bankTransfer.account')}: <span className="font-medium">{issued.bank_account}</span></p>
          <p>{t('subscription.bankTransfer.reference')}: <span className="font-medium">{issued.number}</span></p>
          <p>{t('subscription.bankTransfer.amount')}: <span className="font-medium">{issued.total} {issued.currency}</span></p>
          <p>{t('subscription.bankTransfer.due')}: <span className="font-medium">{day(issued.due_on)}</span></p>
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
