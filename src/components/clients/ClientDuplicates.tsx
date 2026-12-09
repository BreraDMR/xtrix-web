import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'

type Group = Schema<'DuplicateGroupOut'>
type Preview = Schema<'MergePreviewOut'>
type Merge = Schema<'ClientMergeOut'>

const DUPLICATES_KEY = ['client-duplicates']
const reasonNames: Record<Group['reason'], TranslationKey> = {
  phone: 'clientDuplicates.reason.phone', email: 'clientDuplicates.reason.email',
  name_birthday: 'clientDuplicates.reason.name_birthday',
}
const areaNames: Record<string, TranslationKey> = {
  visits: 'clientDuplicates.area.visits', notes: 'clientDuplicates.area.notes',
  field_values: 'clientDuplicates.area.field_values', consents: 'clientDuplicates.area.consents',
  loyalty: 'clientDuplicates.area.loyalty', cashback: 'clientDuplicates.area.cashback',
  conversations: 'clientDuplicates.area.conversations', telegram: 'clientDuplicates.area.telegram',
  waitlist: 'clientDuplicates.area.waitlist', questionnaires: 'clientDuplicates.area.questionnaires',
  online_bookings: 'clientDuplicates.area.online_bookings', product_usage: 'clientDuplicates.area.product_usage',
  specialists: 'clientDuplicates.area.specialists',
}

// Duplicate clients of the salon (D5): pick the card that stays, see what moves, merge, undo. Owner-level.
export default function ClientDuplicates() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const groups = useQuery<Group[]>({
    queryKey: DUPLICATES_KEY,
    queryFn: async () => (await api.get<Group[]>('/businesses/me/client-duplicates')).data,
  })
  const merges = useQuery<Merge[]>({
    queryKey: [...DUPLICATES_KEY, 'merges'],
    queryFn: async () => (await api.get<Merge[]>('/businesses/me/client-duplicates/merges')).data,
  })
  const [pair, setPair] = useState<{ keep: number; merge: number } | null>(null)
  const [error, setError] = useState('')

  const refresh = () => Promise.all([
    queryClient.invalidateQueries({ queryKey: DUPLICATES_KEY }),
    queryClient.invalidateQueries({ queryKey: ['clients'] }),
  ])

  const undo = async (id: number) => {
    setError('')
    try {
      await api.post(`/businesses/me/client-duplicates/merges/${id}/undo`)
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('clientDuplicates.undoFailed')))
    }
  }

  if (groups.isLoading) return <LoadingSpinner />
  if (groups.isError) return <QueryError retry={groups.refetch} />
  const list = groups.data ?? []
  const recent = (merges.data ?? []).filter((item) => item.undone_at == null)

  return (
    <div className="grid gap-4">
      <p className="text-sm text-[var(--workspace-muted)]">{t('clientDuplicates.hint')}</p>
      {list.length === 0 && <p className="text-sm text-[var(--workspace-muted)]">{t('clientDuplicates.none')}</p>}
      {list.map((group) => (
        <DuplicateGroup key={group.clients.map((c) => c.id).join('-')} group={group} onPick={setPair} />
      ))}
      {pair && <MergePreview pair={pair} onDone={async () => { setPair(null); await refresh() }} onCancel={() => setPair(null)} />}
      {recent.length > 0 && (
        <section className="grid gap-2">
          <h3 className="text-sm font-semibold text-[var(--workspace-ink)]">{t('clientDuplicates.recent')}</h3>
          {recent.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg border border-[var(--workspace-line)] p-2 text-sm">
              <span>{t('clientDuplicates.merged').replace('{merge}', `#${item.merge_id}`).replace('{keep}', `#${item.keep_id}`)}</span>
              <Button variant="secondary" onClick={() => void undo(item.id)}>{t('clientDuplicates.undo')}</Button>
            </div>
          ))}
        </section>
      )}
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}

function DuplicateGroup({ group, onPick }: { group: Group; onPick: (pair: { keep: number; merge: number }) => void }) {
  const { t } = useTranslation()
  const [keep, setKeep] = useState(group.clients[0].id)
  const kept = group.clients.find((c) => c.id === keep)!
  const name = `dup-${group.clients.map((c) => c.id).join('-')}`
  return (
    <section className="grid gap-2 rounded-lg border border-[var(--workspace-line)] p-3">
      <h3 className="text-sm font-semibold text-[var(--workspace-ink)]">{t(reasonNames[group.reason])}</h3>
      {group.clients.map((c) => (
        <div key={c.id} className="flex flex-wrap items-center gap-2 text-sm">
          <label className="flex min-w-0 flex-1 items-center gap-2">
            <input type="radio" name={name} checked={keep === c.id} onChange={() => setKeep(c.id)} />
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {c.full_name}
              <span className="ml-2 text-[var(--workspace-muted)]">{[c.contact_phone, c.contact_email].filter(Boolean).join(' · ')}</span>
            </span>
          </label>
          {c.id !== keep && (
            <Button variant="secondary" onClick={() => onPick({ keep, merge: c.id })}>
              {t('clientDuplicates.mergeInto').replace('{merge}', c.full_name).replace('{keep}', kept.full_name)}
            </Button>
          )}
        </div>
      ))}
    </section>
  )
}

function MergePreview({ pair, onDone, onCancel }: {
  pair: { keep: number; merge: number }; onDone: () => Promise<void>; onCancel: () => void
}) {
  const { t } = useTranslation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const preview = useQuery<Preview>({
    queryKey: [...DUPLICATES_KEY, 'preview', pair.keep, pair.merge],
    queryFn: async () => (await api.get<Preview>('/businesses/me/client-duplicates/preview', { params: pair })).data,
  })
  const merge = async () => {
    setBusy(true)
    setError('')
    try {
      await api.post('/businesses/me/client-duplicates/merge', pair)
      await onDone()
    } catch (err) {
      setError(apiErrorMessage(err, t('clientDuplicates.mergeFailed')))
    } finally {
      setBusy(false)
    }
  }
  if (preview.isLoading) return <LoadingSpinner />
  if (preview.isError || !preview.data) return <QueryError retry={preview.refetch} />
  const data = preview.data
  return (
    <section aria-label={t('clientDuplicates.preview')} className="grid gap-2 rounded-lg border border-[var(--workspace-accent-line)] bg-[var(--workspace-accent-soft)] p-3 text-sm">
      <h3 className="font-semibold text-[var(--workspace-ink)]">
        {t('clientDuplicates.mergeInto').replace('{merge}', data.merge.full_name).replace('{keep}', data.keep.full_name)}
      </h3>
      {data.moves.length === 0
        ? <p>{t('clientDuplicates.nothingMoves')}</p>
        : <ul className="grid gap-0.5">
          {data.moves.map((item) => (
            <li key={item.area}>{`${areaNames[item.area] ? t(areaNames[item.area]) : item.area}: ${item.count}`}</li>
          ))}
        </ul>}
      {data.tags_after.length > 0 && <p>{t('clientDuplicates.tagsAfter')}: {data.tags_after.join(', ')}</p>}
      {data.contacts_to_add.length > 0 && <p>
        {(data.keep_card_shared ? t('clientDuplicates.contactsNotAdded') : t('clientDuplicates.contactsAdded'))}: {data.contacts_to_add.join(', ')}
      </p>}
      {data.merge_card_shared && <p>{t('clientDuplicates.mergeShared')}</p>}
      <div className="flex gap-2">
        <Button disabled={busy} onClick={() => void merge()}>{t('clientDuplicates.merge')}</Button>
        <Button variant="quiet" onClick={onCancel}>{t('common.cancel')}</Button>
      </div>
      {error && <p role="alert" className="text-[var(--tint-red-ink)]">{error}</p>}
    </section>
  )
}
