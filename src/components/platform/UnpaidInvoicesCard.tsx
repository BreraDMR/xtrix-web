import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

type Row = Schema<'UnpaidInvoiceOut'>

const day = (iso: string) => iso.split('-').reverse().join('.')

// Bank transfer invoices waiting for the money. Marking one paid opens the plan for its full period;
// check the bank statement (reference = invoice number) first.
export default function UnpaidInvoicesCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const unpaid = useQuery<Row[]>({
    queryKey: ['platform-unpaid-invoices'],
    queryFn: async () => (await api.get<Row[]>('/platform/invoices/unpaid')).data,
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!unpaid.data) return null

  const markPaid = async (row: Row) => {
    setBusy(true)
    setError('')
    try {
      await api.post(`/platform/invoices/${row.id}/paid`)
      await queryClient.invalidateQueries({ queryKey: ['platform-unpaid-invoices'] })
    } catch (err) {
      setError(apiErrorMessage(err, t('platform.unpaid.failed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('platform.unpaid.title')}</h2>
      <p className="mb-3 text-sm text-[var(--workspace-muted)]">{t('platform.unpaid.hint')}</p>
      {unpaid.data.length === 0 ? (
        <p className="text-sm text-[var(--workspace-muted)]">{t('platform.unpaid.empty')}</p>
      ) : (
        <ul className="grid gap-2">
          {unpaid.data.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 break-words text-sm">
                <span className="font-medium text-[var(--workspace-ink)]">{row.number}</span>
                <span className="ml-2 text-[var(--workspace-ink)]">{row.total} {row.currency}</span>
                <span className="ml-2 text-[var(--workspace-muted)]">
                  {[row.buyer.name, row.payer_email, `${t('platform.unpaid.due')} ${day(row.due_on)}`].filter(Boolean).join(' · ')}
                </span>
              </span>
              <Button variant="secondary" disabled={busy} aria-label={`${t('platform.unpaid.markPaid')} ${row.number}`}
                onClick={() => markPaid(row)}>
                {t('platform.unpaid.markPaid')}
              </Button>
            </li>
          ))}
        </ul>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
