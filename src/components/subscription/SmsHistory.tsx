import { useId, useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useMyBusiness } from '../../hooks/useMyBusiness'
import { SMS_LEDGER_KEY } from '../../hooks/useSalonSms'
import { useTranslation } from '../../hooks/useTranslation'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'
import TablePagination from '../TablePagination'

type Ledger = Schema<'PaginatedResponse_SmsLedgerOut_'>
const PER_PAGE = 10

export default function SmsHistory() {
  const { t, locale } = useTranslation()
  const titleId = useId()
  const [page, setPage] = useState(1)
  const timeZone = useMyBusiness().data?.timezone ?? undefined
  const ledger = useQuery<Ledger>({
    queryKey: [...SMS_LEDGER_KEY, page],
    queryFn: async () => (await api.get<Ledger>('/businesses/me/sms/ledger', { params: { page, per_page: PER_PAGE } })).data,
    placeholderData: keepPreviousData,
  })

  const when = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone })
  const signed = new Intl.NumberFormat(locale, { signDisplay: 'exceptZero' })
  const money = (amount: string, currency: string) => new Intl.NumberFormat(locale, {
    style: 'currency', currency, minimumFractionDigits: Number.isInteger(Number(amount)) ? 0 : 2, maximumFractionDigits: 2,
  }).format(Number(amount))

  return <section className="mt-6">
    <h3 id={titleId} className="mb-2 font-semibold text-[var(--workspace-ink)]">{t('smsPacks.history')}</h3>
    {ledger.isLoading ? <LoadingSpinner /> : !ledger.data ? <QueryError retry={ledger.refetch} error={ledger.error} />
      : ledger.data.items.length === 0 ? <p className="text-sm text-[var(--workspace-muted)]">{t('smsPacks.historyEmpty')}</p>
        : <>
          <ul aria-labelledby={titleId}>
            {ledger.data.items.map((row) => <li key={row.id}
              className="flex items-start justify-between gap-4 border-t border-[var(--workspace-line)] py-3 text-sm">
              <span className="min-w-0">
                <span className="block text-[var(--workspace-ink)]">{t(`smsPacks.kind.${row.kind}`)}</span>
                <span className="block text-[13px] text-[var(--workspace-muted)]">{when.format(new Date(row.created_at))}</span>
              </span>
              <span className="shrink-0 text-right tabular-nums">
                <span className="block font-medium text-[var(--workspace-ink)]">{signed.format(row.parts)}</span>
                {row.amount && row.currency && <span className="block text-[13px] text-[var(--workspace-muted)]">{money(row.amount, row.currency)}</span>}
              </span>
            </li>)}
          </ul>
          {ledger.data.pages > 1 && <TablePagination currentPage={page} totalPages={ledger.data.pages}
            totalItems={ledger.data.total} perPage={PER_PAGE} onPageChange={setPage} />}
        </>}
  </section>
}
