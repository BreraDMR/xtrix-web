import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage, apiErrorStatus } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import { INTL_LOCALE } from '../booking/intl'

type Consent = Schema<'MarketingConsentOut'>
type ConsentEvent = Schema<'MarketingConsentEventOut'>

const sourceNames: Record<string, TranslationKey> = {
  public_booking: 'clientConsent.source.public_booking', waitlist: 'clientConsent.source.waitlist',
  unsubscribe_link: 'clientConsent.source.unsubscribe_link', owner_request: 'clientConsent.source.owner_request',
}

// The client's marketing consent in this salon (D6): state, the journal with the wording they ticked, withdraw.
export default function ClientConsent({ clientId }: { clientId: number }) {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const base = `/businesses/me/clients/${clientId}/marketing-consent`
  const consent = useQuery<Consent | null>({
    queryKey: ['client-consent', clientId],
    queryFn: async () => {
      try {
        return (await api.get<Consent>(base)).data
      } catch (err) {
        if (apiErrorStatus(err) === 404) return null
        throw err
      }
    },
    retry: false,
  })
  const history = useQuery<ConsentEvent[]>({
    queryKey: ['client-consent', clientId, 'history'],
    queryFn: async () => (await api.get<ConsentEvent[]>(`${base}/history`)).data,
    retry: false,
  })
  const [error, setError] = useState('')

  const withdraw = async () => {
    setError('')
    try {
      await api.post(`${base}/revoke`)
      await queryClient.invalidateQueries({ queryKey: ['client-consent', clientId] })
    } catch (err) {
      setError(apiErrorMessage(err, t('clientConsent.withdrawFailed')))
    }
  }

  if (consent.isLoading || consent.isError) return null
  const state = consent.data
  const when = (iso: string) => new Date(iso).toLocaleString(INTL_LOCALE[locale],
    { dateStyle: 'medium', timeStyle: 'short' })
  const source = (value: string) => (sourceNames[value] ? t(sourceNames[value]) : value)

  return (
    <div className="grid gap-2 text-sm">
      <h2 className="text-base font-semibold text-[var(--workspace-ink)]">{t('clientConsent.title')}</h2>
      <p className="text-[var(--workspace-ink)]">
        {state == null ? t('clientConsent.never')
          : state.status === 'subscribed' ? t('clientConsent.subscribed') : t('clientConsent.unsubscribed')}
      </p>
      {state?.status === 'subscribed' && (
        <div><Button variant="secondary" onClick={() => void withdraw()}>{t('clientConsent.withdraw')}</Button></div>
      )}
      {(history.data ?? []).length > 0 && (
        <ul aria-label={t('clientConsent.history')} className="grid gap-1 text-[13px] text-[var(--workspace-muted)]">
          {(history.data ?? []).map((event, index) => (
            <li key={`${event.created_at}-${index}`}>
              {`${when(event.created_at)} · ${event.action === 'subscribed' ? t('clientConsent.agreed') : t('clientConsent.withdrew')} · ${source(event.source)}`}
              {event.wording && <span className="block italic">«{t(event.wording as TranslationKey)}»</span>}
            </li>
          ))}
        </ul>
      )}
      {error && <p role="alert" className="text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
