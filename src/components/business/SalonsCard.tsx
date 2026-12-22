import { useState, type FormEvent } from 'react'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useMyBusiness } from '../../hooks/useMyBusiness'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import StatusBadge from '../../ui/StatusBadge'

type Salon = Schema<'OwnedSalonOut'>

// The owner's salons. The CRM always shows the salon the owner works in now; switching moves only the
// owner's view (staff stay in their salon), so the app starts over to drop everything cached about the old one.
export default function SalonsCard() {
  const { t } = useTranslation()
  const salons = useQuery<Salon[]>({
    queryKey: ['businesses-mine'],
    queryFn: async () => (await api.get<Salon[]>('/businesses/mine')).data,
  })
  const { data: current } = useMyBusiness()
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!salons.data) return null

  const switchTo = async (id: number) => {
    setBusy(true)
    setError('')
    try {
      await api.post(`/businesses/${id}/activate`)
      window.location.assign('/app')
    } catch (err) {
      setError(apiErrorMessage(err, t('business.salons.switchFailed')))
      setBusy(false)
    }
  }

  const open = async (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    setBusy(true)
    setError('')
    try {
      // the new salon starts in the current one's zone and currency, not the API's UTC and EUR;
      // the owner can still change both in its settings, which is where they land next
      const timezone = current?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone
      await api.post('/businesses/', {
        name: name.trim(), business_type: 'salon',
        ...(timezone ? { timezone } : {}),
        ...(current?.currency ? { currency: current.currency } : {}),
      })
      // the new salon is the one the owner works in now; its settings are the first thing to fill
      window.location.assign('/app/business')
    } catch (err) {
      setError(apiErrorMessage(err, t('business.salons.openFailed')))
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">
        {t('business.salons.title')}
      </h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">{t('business.salons.hint')}</p>
      <ul className="grid gap-2">
        {salons.data.map((salon) => (
          <li key={salon.id} className="flex flex-wrap items-center justify-between gap-2">
            <span className="min-w-0 break-words font-medium text-[var(--workspace-ink)]">{salon.name}</span>
            {salon.active ? (
              <StatusBadge tone="success" dot>{t('business.salons.current')}</StatusBadge>
            ) : (
              <Button variant="secondary" disabled={busy} onClick={() => switchTo(salon.id)}>
                {t('business.salons.switch')}
              </Button>
            )}
          </li>
        ))}
      </ul>
      {adding ? (
        <form onSubmit={open} className="mt-4 grid max-w-md gap-2">
          <label htmlFor="new-salon-name" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('business.salons.newName')}
          </label>
          <Input id="new-salon-name" value={name} maxLength={255} onChange={(e) => setName(e.target.value)} />
          <div>
            <Button type="submit" disabled={busy || !name.trim()}>{t('business.salons.create')}</Button>
          </div>
        </form>
      ) : (
        <div className="mt-4">
          <Button variant="secondary" onClick={() => setAdding(true)}>{t('business.salons.add')}</Button>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
