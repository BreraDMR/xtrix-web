import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import QueryError from '../QueryError'
import { useTranslation } from '../../hooks/useTranslation'
import type { SalonReviewOut } from '../../api/types'

// Clients' ratings of their visits (D9), newest first; the owner narrows them to the low ones.
// `page`: the card is the whole page - staff with a "reports" role read the ratings there (W62).
export default function ReviewsCard({ page = false }: { page?: boolean }) {
  const { t, locale } = useTranslation()
  const [low, setLow] = useState(false)
  const query = useQuery<SalonReviewOut[]>({
    queryKey: ['salon-reviews', low],
    queryFn: async () => (await api.get<SalonReviewOut[]>('/businesses/me/reviews', low ? { params: { low: true } } : undefined)).data,
  })
  const when = (value?: string | null) => (value ? new Date(value).toLocaleDateString(locale) : '')

  return (
    <section aria-labelledby="salon-reviews-title" className="ui-card rounded-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {page
          ? <h1 id="salon-reviews-title" className="page-title">{t('reviews.title')}</h1>
          : <h2 id="salon-reviews-title" className="text-lg font-semibold">{t('reviews.title')}</h2>}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={low} onChange={(event) => setLow(event.target.checked)} />
          {t('reviews.onlyLow')}
        </label>
      </div>
      {query.isError ? <QueryError retry={query.refetch} /> : (
        <ul className="mt-4 grid gap-3">
          {(query.data ?? []).map((item) => (
            <li key={item.id} className="rounded-md border border-[var(--workspace-line)] p-3 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                {/* a role without "clients" gets no name - and no link into a card it can't open */}
                {item.client_name
                  ? <Link to={`/clients/${item.client_id}`} className="font-medium hover:underline">{item.client_name}</Link>
                  : <span className="font-medium text-[var(--workspace-muted)]">—</span>}
                <span className={item.rating <= 3 ? 'font-semibold text-[var(--tint-red-ink)]' : 'font-semibold'}>
                  {`${item.rating}/5`}
                </span>
              </div>
              <p className="text-xs text-[var(--workspace-muted)]">
                {[when(item.visit_start), item.service_name].filter(Boolean).join(' · ')}
              </p>
              {item.comment && <p className="mt-1 whitespace-pre-line">{item.comment}</p>}
            </li>
          ))}
          {query.data && query.data.length === 0 && (
            <li className="text-sm text-[var(--workspace-muted)]">{t('reviews.empty')}</li>
          )}
        </ul>
      )}
    </section>
  )
}
