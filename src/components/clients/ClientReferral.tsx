import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { ClientPage, Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Input from '../../ui/Input'

type Referrals = Schema<'ReferralsOut'>

// I6b: who brought this client and whom they brought. The reward (the program's referral cashback) is paid
// by the api on the friend's first completed visit; after that the link cannot change.
export default function ClientReferral({ clientId }: { clientId: number }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const key = ['loyalty', 'referrals', clientId]
  const referrals = useQuery<Referrals | null>({
    queryKey: key,
    queryFn: async () => {
      try {
        return (await api.get<Referrals>(`/loyalty/referrals/${clientId}`)).data
      } catch {
        return null  // loyalty off or not ours: no block
      }
    },
  })
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<{ id: number; full_name: string }[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!referrals.data) return null
  const { referred_by: host, friends } = referrals.data

  const search = async () => {
    setError('')
    const { data } = await api.get<ClientPage>('/clients/', { params: { q: query.trim(), per_page: 10 } })
    setFound(data.items.filter((item) => item.id !== clientId).map((item) => ({ id: item.id, full_name: item.full_name })))
  }

  const save = async (hostId: number | null) => {
    setBusy(true)
    setError('')
    try {
      await api.put(`/loyalty/referrals/${clientId}`, { referred_by_client_id: hostId })
      setFound([])
      setQuery('')
      await queryClient.invalidateQueries({ queryKey: key })
    } catch (err) {
      setError(apiErrorMessage(err, t('referrals.failed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section aria-label={t('referrals.title')} className="space-y-2 text-sm">
      <h2 className="text-base font-semibold text-[var(--workspace-ink)]">{t('referrals.title')}</h2>
      {host ? (
        <p>
          {t('referrals.broughtBy')}: <span className="font-medium">{host.full_name}</span>{' '}
          <Button variant="secondary" disabled={busy} onClick={() => void save(null)}>{t('referrals.clear')}</Button>
        </p>
      ) : (
        <div className="flex flex-wrap items-end gap-2">
          <div>
            <label htmlFor={`referral-${clientId}`} className="text-xs text-[var(--workspace-muted)]">{t('referrals.whoBrought')}</label>
            <Input id={`referral-${clientId}`} value={query} maxLength={100} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Button variant="secondary" disabled={query.trim().length < 2} onClick={() => void search()}>{t('common.search')}</Button>
        </div>
      )}
      {found.length > 0 && (
        <ul className="space-y-1">
          {found.map((item) => (
            <li key={item.id}>
              <Button variant="secondary" disabled={busy} onClick={() => void save(item.id)}>{item.full_name}</Button>
            </li>
          ))}
        </ul>
      )}
      {friends.length > 0 && (
        <div>
          <p className="text-xs text-[var(--workspace-muted)]">{t('referrals.brought')}</p>
          <ul>
            {friends.map((friend) => (
              <li key={friend.id}>
                {friend.full_name}{' · '}
                {friend.rewarded_at ? t('referrals.rewarded') : t('referrals.waiting')}
              </li>
            ))}
          </ul>
        </div>
      )}
      {error && <p role="alert" className="text-[var(--tint-red-ink)]">{error}</p>}
    </section>
  )
}
