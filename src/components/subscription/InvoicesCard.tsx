import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

type Invoice = Schema<'InvoiceOut'>

const day = (iso: string) => iso.split('-').reverse().join('.')

// The platform's own invoices for the subscription: one per payment, the PDF is made when it is issued.
export default function InvoicesCard() {
  const { t } = useTranslation()
  const invoices = useQuery<Invoice[]>({
    queryKey: ['subscription-invoices'],
    queryFn: async () => (await api.get<Invoice[]>('/subscriptions/invoices')).data,
  })
  const [error, setError] = useState('')

  const download = async (invoice: Invoice) => {
    setError('')
    try {
      const { data } = await api.get(`/subscriptions/invoices/${invoice.id}/pdf`, { responseType: 'blob' })
      const url = URL.createObjectURL(data as Blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `invoice-${invoice.number}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch {
      setError(t('subscription.invoices.downloadFailed'))
    }
  }

  if (!invoices.data) return null
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-3 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">
        {t('subscription.invoices.title')}
      </h2>
      {invoices.data.length === 0 ? (
        <p className="text-sm text-[var(--workspace-muted)]">{t('subscription.invoices.empty')}</p>
      ) : (
        <ul className="grid gap-2">
          {invoices.data.map((invoice) => (
            <li key={invoice.id} className="flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0">
                <span className="font-medium text-[var(--workspace-ink)]">{invoice.number}</span>
                <span className="ml-2 text-sm text-[var(--workspace-muted)]">{day(invoice.issued_on)}</span>
                <span className="ml-2 text-sm text-[var(--workspace-ink)]">{invoice.total} {invoice.currency}</span>
                {invoice.method === 'bank_transfer' && !invoice.paid_at && (
                  <span className="ml-2 text-sm text-[var(--tint-amber-ink)]">
                    {t('subscription.invoices.unpaid').replace('{date}', day(invoice.due_on))}
                  </span>
                )}
              </span>
              <Button
                variant="secondary"
                aria-label={`${t('subscription.invoices.download')} ${invoice.number}`}
                onClick={() => download(invoice)}
              >
                {t('subscription.invoices.download')}
              </Button>
            </li>
          ))}
        </ul>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
