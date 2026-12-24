import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LuStar } from 'react-icons/lu'
import visitorApi, { visitorKey } from '../../api/visitorClient'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import { Notice } from './VisitorUi'

type Review = Schema<'VisitorReviewOut'>

// W46: the visitor rates a completed visit here, not only behind the D9 email link. The same
// rating the salon sees; it can be changed while the salon still collects it (30 days after the
// visit). The salon's Google link is offered whatever the rating (no gating).
export default function VisitReview({ visitId }: { visitId: number }) {
  const { t } = useTranslation()
  const client = useQueryClient()
  const key = visitorKey('review', visitId)
  const review = useQuery({
    queryKey: key,
    retry: false,
    queryFn: async ({ signal }) => (await visitorApi.get<Review>(`/visitor/visits/${visitId}/review`, { signal })).data,
  })
  const [rating, setRating] = useState<number | null>(null)
  const [comment, setComment] = useState<string | null>(null)
  const send = useMutation({
    mutationFn: async (body: { rating: number; comment: string | null }) =>
      (await visitorApi.put<Review>(`/visitor/visits/${visitId}/review`, body)).data,
    onSuccess: data => { client.setQueryData(key, data); setRating(null); setComment(null) },
  })

  const data = review.data
  // nothing to show while loading, on a failure, or when the salon does not collect ratings
  if (!data || (!data.available && data.rating == null)) return null
  const heading = `visit-${visitId}-review`

  if (!data.available) {
    return <section className="ui-card p-5 sm:p-7" aria-labelledby={heading}>
      <h3 id={heading} className="text-[17px] font-semibold tracking-[-0.02em]">{t('reviewPage.rating')}</h3>
      <p className="mt-3 flex items-center gap-2 text-[15px] font-semibold tabular-nums">
        <LuStar aria-hidden="true" className="h-5 w-5 fill-[var(--tint-amber-ink)] text-[var(--tint-amber-ink)]" />{data.rating}/5
      </p>
      {data.comment && <p className="mt-2 text-sm text-[var(--workspace-muted)] [overflow-wrap:anywhere]">{data.comment}</p>}
    </section>
  }

  const chosen = rating ?? data.rating
  const text = comment ?? data.comment ?? ''
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (chosen) send.mutate({ rating: chosen, comment: text.trim() || null })
  }

  return <section className="ui-card p-5 sm:p-7" aria-labelledby={heading}>
    <h3 id={heading} className="text-[17px] font-semibold tracking-[-0.02em]">{t('reviewPage.title')}</h3>
    {send.isSuccess && <p role="status" className="mt-4 rounded-2xl bg-[var(--tint-green)] p-4 text-sm text-[var(--tint-green-ink)]">{t('reviewPage.thanks')}</p>}
    {send.isError && <Notice tone="error" className="mt-4">{apiErrorMessage(send.error, t('reviewPage.error'))}</Notice>}
    <form className="mt-4 space-y-4" onSubmit={submit}>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">{t('reviewPage.rating')}</legend>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map(value => <label key={value} className="cursor-pointer">
            <input type="radio" name={`rating-${visitId}`} value={value} aria-label={String(value)} className="sr-only"
              checked={chosen === value} onChange={() => setRating(value)} />
            <LuStar aria-hidden="true" className={`h-9 w-9 ${chosen && value <= chosen
              ? 'fill-[var(--tint-amber-ink)] text-[var(--tint-amber-ink)]' : 'text-[var(--workspace-muted)]'}`} />
          </label>)}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${heading}-comment`} className="mb-1 block text-sm font-medium">{t('reviewPage.comment')}</label>
        <textarea id={`${heading}-comment`} maxLength={2000} rows={3} value={text}
          onChange={event => setComment(event.target.value)} className="ui-input w-full" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={!chosen || send.isPending}>{t(send.isPending ? 'reviewPage.sending' : 'reviewPage.send')}</Button>
        {data.google_review_url && <a href={data.google_review_url} target="_blank" rel="noopener noreferrer"
          className="ui-button ui-button-secondary">{t('reviewPage.google')}</a>}
      </div>
    </form>
  </section>
}
