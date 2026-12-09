import { useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LuStar } from 'react-icons/lu'

import api from '../api/client'
import { apiErrorStatus } from '../api/errors'
import PublicShell from '../components/public/PublicShell'
import LoadingSpinner from '../components/LoadingSpinner'
import { useTranslation } from '../hooks/useTranslation'
import type { PublicReviewOut } from '../api/types'

function readToken(): string {
  try {
    return new URLSearchParams(window.location.hash.replace(/^#/, '')).get('token') ?? ''
  } catch {
    return ''
  }
}

function subscribeToLink(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

// The client's page behind the review email (D9): rate 1-5, an optional comment, and the salon's
// Google link for everyone - before and after rating, whatever the rating (no gating).
export default function ReviewPage() {
  useLocation()
  const token = useSyncExternalStore(subscribeToLink, readToken)
  return <Review key={token} token={token} />
}

function Review({ token }: { token: string }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [rating, setRating] = useState<number | null>(null)
  const [comment, setComment] = useState('')

  const query = useQuery<PublicReviewOut>({
    queryKey: ['public-review', token],
    retry: false,
    enabled: Boolean(token),
    queryFn: async () => (await api.get<PublicReviewOut>('/public/reviews', { params: { token } })).data,
  })
  const send = useMutation({
    mutationFn: async () => (await api.post<PublicReviewOut>('/public/reviews', {
      token, rating, comment: comment.trim() || null,
    })).data,
    onSuccess: (data) => queryClient.setQueryData(['public-review', token], data),
  })

  let body: React.ReactNode
  if (!token) body = <p className="text-sm text-[var(--workspace-muted)]">{t('reviewPage.missing')}</p>
  else if (query.isLoading) body = <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
  else if (query.isError) {
    const status = apiErrorStatus(query.error)
    body = <p className="text-sm text-[var(--workspace-muted)]">
      {status === 400 || status === 404 ? t('reviewPage.invalid') : t('reviewPage.error')}
    </p>
  } else if (query.data) {
    const data = query.data
    const chosen = rating ?? data.rating
    body = (
      <>
        <p className="text-sm text-[var(--workspace-muted)]">
          {[data.business_name, data.service_name, data.visit_time].filter(Boolean).join(' · ')}
        </p>
        {send.isSuccess ? (
          <p role="status" className="mt-6 rounded-2xl bg-[var(--tint-green)] p-4 text-sm text-[var(--tint-green-ink)]">
            {t('reviewPage.thanks')}
          </p>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); if (rating) send.mutate() }}>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">{t('reviewPage.rating')}</legend>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <label key={value} className="cursor-pointer">
                    <input type="radio" name="rating" value={value} aria-label={String(value)} className="sr-only"
                      checked={chosen === value} onChange={() => setRating(value)} />
                    <LuStar aria-hidden="true" className={`h-9 w-9 ${chosen && value <= chosen
                      ? 'fill-[var(--tint-amber-ink)] text-[var(--tint-amber-ink)]' : 'text-[var(--workspace-muted)]'}`} />
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="review-comment" className="mb-1 block text-sm font-medium">{t('reviewPage.comment')}</label>
              <textarea id="review-comment" maxLength={2000} rows={3} value={comment}
                onChange={(event) => setComment(event.target.value)} className="ui-input w-full" />
            </div>
            {send.isError && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{t('reviewPage.error')}</p>}
            <button type="submit" disabled={!rating || send.isPending} className="ui-button ui-button-primary w-full sm:w-auto">
              {send.isPending ? t('reviewPage.sending') : t('reviewPage.send')}
            </button>
          </form>
        )}
        {data.google_review_url && (
          <a href={data.google_review_url} target="_blank" rel="noopener noreferrer"
            className="mt-6 ui-button ui-button-secondary w-full sm:w-auto">
            {t('reviewPage.google')}
          </a>
        )}
      </>
    )
  }

  return (
    <PublicShell title={t('reviewPage.title')} width="2xl">
      <section className="ui-card p-6 sm:p-8">
        <h1 className="mb-2 text-xl font-semibold">{t('reviewPage.title')}</h1>
        {body}
      </section>
    </PublicShell>
  )
}
