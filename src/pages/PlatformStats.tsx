import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'

import api from '../api/client'
import type { Schema } from '../api/types'
import LoadingSpinner from '../components/LoadingSpinner'
import QueryError from '../components/QueryError'
import TablePagination from '../components/TablePagination'
import { INTL_LOCALE } from '../components/booking/intl'
import { useTranslation } from '../hooks/useTranslation'
import type { TranslationKey } from '../i18n/translations'
import { useAuthStore } from '../store/authStore'
import Card from '../ui/Card'
import GrowthCard from '../components/platform/GrowthCard'
import UnpaidInvoicesCard from '../components/platform/UnpaidInvoicesCard'
import Select from '../ui/Select'
import StatusBadge from '../ui/StatusBadge'

type Stats = Schema<'PlatformStatsOut'>
type Sort = 'visits_period' | 'messages_sent' | 'messages_failed' | 'ai_requests' | 'errors' | 'file_bytes' | 'clients' | 'staff' | 'created_at' | 'name'

const PERIODS = [7, 30, 90, 365] as const
const SORTS: { value: Sort; label: TranslationKey }[] = [
  { value: 'visits_period', label: 'platform.col.visits' },
  { value: 'messages_sent', label: 'platform.col.messages' },
  { value: 'ai_requests', label: 'platform.col.ai' },
  { value: 'errors', label: 'platform.col.errors' },
  { value: 'file_bytes', label: 'platform.col.files' },
  { value: 'clients', label: 'platform.col.clients' },
  { value: 'created_at', label: 'platform.col.created' },
  { value: 'name', label: 'platform.col.salon' },
]

function bytes(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`
  if (n < 1024 * 1024 * 1024) return `${Math.round(n / (1024 * 1024))} MB`
  return `${(n / (1024 * 1024 * 1024)).toFixed(1)} GB`
}

// Every salon and its load, for platform admins: visits, messages, AI requests, stored files, errors.
export default function PlatformStats() {
  const { t, locale } = useTranslation()
  const isAdmin = useAuthStore((state) => state.user?.role === 'admin')
  const [days, setDays] = useState(30)
  const [sort, setSort] = useState<Sort>('visits_period')
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(50)
  const stats = useQuery<Stats>({
    queryKey: ['platform-stats', days, sort, page, perPage],
    queryFn: async () => (await api.get<Stats>('/platform/stats', { params: { days, sort, page, per_page: perPage } })).data,
    enabled: isAdmin,
    placeholderData: keepPreviousData,
  })
  const number = new Intl.NumberFormat(INTL_LOCALE[locale])
  const n = (value: number) => number.format(value)

  if (!isAdmin) {
    return <Card className="p-6"><p className="text-sm text-[var(--workspace-muted)]">{t('platform.adminsOnly')}</p></Card>
  }

  const totals = stats.data?.totals
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--workspace-ink)]">{t('platform.title')}</h1>
        <div className="flex flex-wrap gap-3">
          <label className="grid gap-1 text-sm text-[var(--workspace-muted)]">
            {t('platform.period')}
            <Select value={days} onChange={(e) => { setDays(Number(e.target.value)); setPage(1) }}>
              {PERIODS.map((value) => <option key={value} value={value}>{t('platform.days').replace('{n}', String(value))}</option>)}
            </Select>
          </label>
          <label className="grid gap-1 text-sm text-[var(--workspace-muted)]">
            {t('platform.sort')}
            <Select value={sort} onChange={(e) => { setSort(e.target.value as Sort); setPage(1) }}>
              {SORTS.map(({ value, label }) => <option key={value} value={value}>{t(label)}</option>)}
            </Select>
          </label>
        </div>
      </div>

      <GrowthCard days={days} />

      {stats.isError && <QueryError retry={() => stats.refetch()} />}
      {stats.isPending && !stats.data && <LoadingSpinner />}

      {totals && (
        <Card className="p-5">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {([
              ['platform.totals.salons', n(totals.businesses)],
              ['platform.col.visits', n(totals.visits_period)],
              ['platform.col.messages', `${n(totals.messages_sent)} / ${n(totals.messages_failed)}`],
              ['platform.col.ai', `${n(totals.ai_requests)} / ${n(totals.ai_failed)}`],
              ['platform.col.files', bytes(totals.file_bytes)],
              ['platform.col.errors', n(totals.errors)],
            ] as [TranslationKey, string][]).map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-[var(--workspace-muted)]">{t(label)}</dt>
                <dd className="mt-1 text-lg font-semibold text-[var(--workspace-ink)]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-[var(--workspace-muted)]">{t('platform.hint')}</p>
        </Card>
      )}

      {stats.data && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[var(--workspace-line)] text-sm">
              <thead className="bg-[var(--workspace-subtle)] text-left text-xs uppercase tracking-wide text-[var(--workspace-muted)]">
                <tr>
                  <th scope="col" className="px-4 py-3">{t('platform.col.salon')}</th>
                  <th scope="col" className="px-4 py-3">{t('platform.col.owner')}</th>
                  <th scope="col" className="px-4 py-3 text-right">{t('platform.col.staff')}</th>
                  <th scope="col" className="px-4 py-3 text-right">{t('platform.col.clients')}</th>
                  <th scope="col" className="px-4 py-3 text-right">{t('platform.col.visits')}</th>
                  <th scope="col" className="px-4 py-3 text-right">{t('platform.col.messages')}</th>
                  <th scope="col" className="px-4 py-3 text-right">{t('platform.col.ai')}</th>
                  <th scope="col" className="px-4 py-3 text-right">{t('platform.col.files')}</th>
                  <th scope="col" className="px-4 py-3 text-right">{t('platform.col.errors')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--workspace-line)] text-[var(--workspace-ink)]">
                {stats.data.items.map((row) => (
                  <tr key={row.business_id}>
                    <th scope="row" className="px-4 py-3 text-left font-medium">
                      {row.name} {row.is_demo && <StatusBadge tone="neutral">{t('platform.demo')}</StatusBadge>}
                    </th>
                    <td className="px-4 py-3 text-[var(--workspace-muted)]">{row.owner_email ?? '—'}</td>
                    <td className="px-4 py-3 text-right">{n(row.staff)}</td>
                    <td className="px-4 py-3 text-right">{n(row.clients)}</td>
                    <td className="px-4 py-3 text-right" title={t('platform.visitsTotal').replace('{n}', n(row.visits_total))}>{n(row.visits_period)}</td>
                    <td className="px-4 py-3 text-right">{n(row.messages_sent)}{row.messages_failed > 0 && <span className="text-[var(--tint-red-ink)]"> / {n(row.messages_failed)}</span>}</td>
                    <td className="px-4 py-3 text-right">{n(row.ai_requests)}{row.ai_failed > 0 && <span className="text-[var(--tint-red-ink)]"> / {n(row.ai_failed)}</span>}</td>
                    <td className="px-4 py-3 text-right" title={t('platform.filesCount').replace('{n}', n(row.files))}>{bytes(row.file_bytes)}</td>
                    <td className="px-4 py-3 text-right">
                      {row.errors > 0 ? <StatusBadge tone="danger">{n(row.errors)}</StatusBadge> : '0'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination
            currentPage={stats.data.page}
            totalPages={stats.data.pages}
            totalItems={stats.data.total}
            perPage={perPage}
            onPageChange={setPage}
            onPerPageChange={(value) => { setPerPage(value); setPage(1) }}
            perPageOptions={[20, 50, 100, 200]}
          />
        </Card>
      )}
      <UnpaidInvoicesCard />
    </div>
  )
}
