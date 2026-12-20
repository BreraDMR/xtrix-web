import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import StatusBadge from '../../ui/StatusBadge'

type Owner = Schema<'SalonOwnerOut'>

const OWNERS_KEY = ['businesses-me-owners']

// Owners of the salon (I0): equal rights in the CRM; the main (super) owner alone adds and removes owners,
// hands the main role over and pays. A co-owner needs an owner account of their own first.
export default function OwnersCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const owners = useQuery<Owner[]>({
    queryKey: OWNERS_KEY,
    queryFn: async () => (await api.get<Owner[]>('/businesses/me/owners')).data,
  })
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!owners.data) return null
  const amSuper = owners.data.some((owner) => owner.is_me && owner.is_super)

  const run = async (action: () => Promise<unknown>, fallback: string) => {
    setBusy(true)
    setError('')
    try {
      await action()
      await queryClient.invalidateQueries({ queryKey: OWNERS_KEY })
      return true
    } catch (err) {
      setError(apiErrorMessage(err, fallback))
      return false
    } finally {
      setBusy(false)
    }
  }

  const add = async (event: FormEvent) => {
    event.preventDefault()
    const value = email.trim()
    if (!value) return
    if (await run(() => api.post('/businesses/me/owners', { email: value }), t('business.owners.addFailed'))) {
      setEmail('')
    }
  }

  const label = (owner: Owner) => owner.full_name || owner.email || `#${owner.id}`

  const remove = (owner: Owner) => {
    if (!window.confirm(t('business.owners.confirmRemove').replace('{name}', label(owner)))) return
    void run(() => api.delete(`/businesses/me/owners/${owner.id}`), t('business.owners.changeFailed'))
  }

  const handOver = (owner: Owner) => {
    if (!window.confirm(t('business.owners.confirmSuper').replace('{name}', label(owner)))) return
    void run(() => api.post(`/businesses/me/owners/${owner.id}/super`), t('business.owners.changeFailed'))
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">
        {t('business.owners.title')}
      </h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">
        {amSuper ? t('business.owners.hint') : t('business.owners.hintCoOwner')}
      </p>
      <ul className="grid gap-3">
        {owners.data.map((owner) => (
          <li key={owner.id} className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="break-words font-medium text-[var(--workspace-ink)]">{label(owner)}</span>
                {owner.is_super && <StatusBadge tone="success" dot>{t('business.owners.main')}</StatusBadge>}
                {owner.is_me && <span className="text-xs text-[var(--workspace-muted)]">{t('business.owners.you')}</span>}
              </div>
              {owner.full_name && owner.email && (
                <span className="block break-all text-xs text-[var(--workspace-muted)]">{owner.email}</span>
              )}
            </div>
            {amSuper && !owner.is_super && (
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" disabled={busy} onClick={() => handOver(owner)}>
                  {t('business.owners.makeMain')}
                </Button>
                <Button variant="secondary" disabled={busy} onClick={() => remove(owner)}>
                  {t('business.owners.remove')}
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {amSuper && (
        <form onSubmit={add} className="mt-4 grid max-w-md gap-2">
          <label htmlFor="new-owner-email" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('business.owners.email')}
          </label>
          <Input id="new-owner-email" type="email" value={email} maxLength={254}
            onChange={(e) => setEmail(e.target.value)} />
          <div>
            <Button type="submit" disabled={busy || !email.trim()}>{t('business.owners.add')}</Button>
          </div>
        </form>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
