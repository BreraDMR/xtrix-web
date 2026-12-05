import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { BusinessOut, Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Card from '../../ui/Card'
import Button from '../../ui/Button'
import Input from '../../ui/Input'

type Salon = Schema<'OwnedSalonOut'>
type SharedClient = Schema<'SharedClientOut'>

// Shared client base between the owner's salons. Only the card comes over; visits, notes, loyalty and
// consents stay with the salon where they happened. Both salons have to share for a card to be offered.
export default function SharedClientsCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const salons = useQuery<Salon[]>({
    queryKey: ['businesses-mine'],
    queryFn: async () => (await api.get<Salon[]>('/businesses/mine')).data,
  })
  const several = (salons.data?.length ?? 0) > 1
  const business = useQuery<BusinessOut>({
    queryKey: ['business', 'me'],
    queryFn: async () => (await api.get<BusinessOut>('/businesses/me')).data,
    enabled: several,
  })
  const sharing = Boolean(business.data?.share_clients)
  const [search, setSearch] = useState('')
  const found = useQuery<SharedClient[]>({
    queryKey: ['shared-clients', search.trim()],
    queryFn: async () =>
      (await api.get<SharedClient[]>('/businesses/me/shared-clients', { params: { search: search.trim() } })).data,
    enabled: sharing && search.trim().length > 0,
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [added, setAdded] = useState('')

  if (!several || !business.data) return null
  const salonId = business.data.id

  const toggle = async () => {
    setBusy(true)
    setError('')
    try {
      await api.put(`/businesses/${salonId}`, { share_clients: !sharing })
      await queryClient.invalidateQueries({ queryKey: ['business', 'me'] })
    } catch (err) {
      setError(apiErrorMessage(err, t('business.sharedClients.failed')))
    } finally {
      setBusy(false)
    }
  }

  const bring = async (client: SharedClient) => {
    setBusy(true)
    setError('')
    setAdded('')
    try {
      await api.post(`/businesses/me/shared-clients/${client.id}`)
      setAdded(t('business.sharedClients.added').replace('{name}', client.full_name ?? ''))
      await queryClient.invalidateQueries({ queryKey: ['shared-clients'] })
      await queryClient.invalidateQueries({ queryKey: ['clients'] })
    } catch (err) {
      setError(apiErrorMessage(err, t('business.sharedClients.failed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">
            {t('business.sharedClients.title')}
          </h2>
          <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('business.sharedClients.hint')}</p>
        </div>
        <Button
          role="switch"
          aria-checked={sharing}
          aria-label={t('business.sharedClients.switch')}
          disabled={busy}
          onClick={toggle}
          variant={sharing ? 'secondary' : 'primary'}
          className="shrink-0"
        >
          {sharing ? t('business.sharedClients.off') : t('business.sharedClients.on')}
        </Button>
      </div>
      {sharing && (
        <div className="mt-4 grid max-w-xl gap-2">
          <label htmlFor="shared-client-search" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('business.sharedClients.search')}
          </label>
          <Input id="shared-client-search" value={search} maxLength={100} onChange={(e) => setSearch(e.target.value)} />
          {found.data && found.data.length === 0 && (
            <p className="text-sm text-[var(--workspace-muted)]">{t('business.sharedClients.none')}</p>
          )}
          <ul className="grid gap-2">
            {found.data?.map((client) => (
              <li key={client.id} className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 break-words">
                  <span className="font-medium text-[var(--workspace-ink)]">{client.full_name}</span>
                  <span className="ml-2 text-sm text-[var(--workspace-muted)]">
                    {[client.contact_phone, client.contact_email, client.salon_name].filter(Boolean).join(' · ')}
                  </span>
                </span>
                <Button variant="secondary" disabled={busy} onClick={() => bring(client)}>
                  {t('business.sharedClients.bring')}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {added && <p role="status" className="mt-3 text-sm text-[var(--tint-green-ink)]">{added}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
