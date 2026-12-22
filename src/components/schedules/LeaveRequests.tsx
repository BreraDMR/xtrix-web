import { useId, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../../api/client'
import { apiErrorCode, apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import QueryError from '../QueryError'
import { useRunsSalon } from '../tasks/assignees'

type Leave = Schema<'LeaveRequestOut'>
type Visit = Schema<'LeaveVisitOut'>
type Kind = Leave['kind']

const KINDS: Kind[] = ['vacation', 'day_off', 'sick']
const KIND_LABEL: Record<Kind, TranslationKey> = {
  vacation: 'leave.kind.vacation', day_off: 'leave.kind.day_off', sick: 'leave.kind.sick',
}
const STATUS_LABEL: Record<Leave['status'], TranslationKey> = {
  pending: 'leave.status.pending', approved: 'leave.status.approved',
  rejected: 'leave.status.rejected', cancelled: 'leave.status.cancelled',
}

/** Leave requests (R13): everyone asks for their own days; those who run the salon decide. */
export default function LeaveRequests() {
  const { t, locale } = useTranslation()
  const id = useId()
  const runsSalon = useRunsSalon()
  const queryClient = useQueryClient()
  const [kind, setKind] = useState<Kind>('vacation')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  // the request whose visits the manager is looking at before approving
  const [review, setReview] = useState<{ id: number; visits: Visit[] } | null>(null)

  const scope = runsSalon ? 'all' : 'mine'
  const list = useQuery({
    queryKey: ['leave-requests', scope],
    queryFn: async () => (await api.get<Leave[]>('/leave-requests/', { params: { scope } })).data,
  })
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['leave-requests'] })
  const fail = (err: unknown) => setError(apiErrorMessage(err, t('leave.saveFailed')))

  const ask = useMutation({
    mutationFn: async () => (await api.post<Leave>('/leave-requests/', {
      kind, date_from: from, date_to: to || from, note: note.trim() || null,
    })).data,
    onSuccess: () => { setFrom(''); setTo(''); setNote(''); setError(''); void refresh() },
    onError: fail,
  })
  const approve = useMutation({
    mutationFn: async ({ leave, acknowledge }: { leave: Leave; acknowledge: boolean }) => {
      try {
        return (await api.post<Leave>(`/leave-requests/${leave.id}/approve`,
          acknowledge ? { acknowledge_visits: true } : {})).data
      } catch (err) {
        if (apiErrorCode(err) !== 'leave_has_visits') throw err
        const visits = (await api.get<Visit[]>(`/leave-requests/${leave.id}/visits`)).data
        setReview({ id: leave.id, visits })
        return null
      }
    },
    onSuccess: (done) => { if (done) { setReview(null); setError(''); void refresh() } },
    onError: fail,
  })
  const decide = useMutation({
    mutationFn: async ({ leave, action }: { leave: Leave; action: 'reject' | 'cancel' }) =>
      (await api.post<Leave>(`/leave-requests/${leave.id}/${action}`, action === 'reject' ? {} : undefined)).data,
    onSuccess: () => { setError(''); void refresh() },
    onError: fail,
  })

  const day = (value: string) => new Date(`${value}T00:00:00`).toLocaleDateString(locale)
  const time = (value: string) => new Date(value).toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' })
  const busy = ask.isPending || approve.isPending || decide.isPending

  return (
    <div className="space-y-4">
      <Card className="p-5">
        <h2 className="mb-3 text-[15px] font-semibold tracking-tight">{t('leave.askTitle')}</h2>
        <form className="flex flex-wrap items-end gap-3" onSubmit={(event) => { event.preventDefault(); ask.mutate() }}>
          <div>
            <label htmlFor={`${id}-kind`} className="mb-1 block text-xs font-medium">{t('leave.kind')}</label>
            <Select id={`${id}-kind`} value={kind} onChange={event => setKind(event.target.value as Kind)}>
              {KINDS.map(value => <option key={value} value={value}>{t(KIND_LABEL[value])}</option>)}
            </Select>
          </div>
          <div>
            <label htmlFor={`${id}-from`} className="mb-1 block text-xs font-medium">{t('leave.from')}</label>
            <Input id={`${id}-from`} type="date" required value={from} onChange={event => setFrom(event.target.value)} />
          </div>
          <div>
            <label htmlFor={`${id}-to`} className="mb-1 block text-xs font-medium">{t('leave.to')}</label>
            <Input id={`${id}-to`} type="date" min={from || undefined} value={to} onChange={event => setTo(event.target.value)} />
          </div>
          <div className="min-w-48 flex-1">
            <label htmlFor={`${id}-note`} className="mb-1 block text-xs font-medium">{t('leave.note')}</label>
            <Input id={`${id}-note`} value={note} maxLength={1000} onChange={event => setNote(event.target.value)} />
          </div>
          <Button type="submit" disabled={busy || !from}>{t('leave.ask')}</Button>
        </form>
      </Card>
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
      <Card className="p-5">
        <h2 className="mb-3 text-[15px] font-semibold tracking-tight">
          {t(runsSalon ? 'leave.salonTitle' : 'leave.mineTitle')}
        </h2>
        {list.isError && <QueryError retry={list.refetch} />}
        {list.data?.length === 0 && <p className="text-sm text-[var(--workspace-muted)]">{t('leave.empty')}</p>}
        <ul className="divide-y divide-[var(--workspace-line)]">
          {(list.data ?? []).map(leave => {
            const label = `${leave.specialist_name ?? ''} ${day(leave.date_from)} – ${day(leave.date_to)}`
            return (
              <li key={leave.id} aria-label={label} className="py-3 text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {runsSalon && <span className="font-medium">{leave.specialist_name}</span>}
                  <span>{t(KIND_LABEL[leave.kind])}: {day(leave.date_from)} – {day(leave.date_to)}</span>
                  <span className="text-[var(--workspace-muted)]">{t(STATUS_LABEL[leave.status])}</span>
                  {(leave.visits_in_period ?? 0) > 0 && leave.status === 'pending' && (
                    <span className="text-[var(--tint-amber-ink)]">
                      {t('leave.visits').replace('{count}', String(leave.visits_in_period))}
                    </span>
                  )}
                </div>
                {leave.note && <p className="mt-1 text-[var(--workspace-muted)]">{leave.note}</p>}
                {leave.decision_note && <p className="mt-1 text-[var(--workspace-muted)]">{leave.decision_note}</p>}
                {review?.id === leave.id && (
                  <div className="mt-2 rounded border border-[var(--workspace-line)] p-2">
                    <p className="mb-1">{t('leave.visitsWarning')}</p>
                    <ul className="list-disc pl-5">
                      {review.visits.map(visit => (
                        <li key={visit.id}>{time(visit.date_start)} — {visit.client_name ?? `#${visit.id}`}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  {runsSalon && leave.status === 'pending' && (
                    review?.id === leave.id ? (
                      <Button onClick={() => approve.mutate({ leave, acknowledge: true })} disabled={busy}>
                        {t('leave.approveAnyway')}
                      </Button>
                    ) : (
                      <Button onClick={() => approve.mutate({ leave, acknowledge: false })} disabled={busy}>
                        {t('leave.approve')}
                      </Button>
                    )
                  )}
                  {runsSalon && leave.status === 'pending' && (
                    <Button variant="secondary" onClick={() => decide.mutate({ leave, action: 'reject' })} disabled={busy}>
                      {t('leave.reject')}
                    </Button>
                  )}
                  {(leave.status === 'pending' || (runsSalon && leave.status === 'approved')) && (
                    <Button variant="quiet" onClick={() => decide.mutate({ leave, action: 'cancel' })} disabled={busy}>
                      {t('leave.cancel')}
                    </Button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </Card>
    </div>
  )
}
