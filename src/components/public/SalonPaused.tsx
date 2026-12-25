import type { ReactNode } from 'react'
import type { PausedSalon } from '../../api/errors'
import { useTranslation } from '../../hooks/useTranslation'

// Shown when a public link answers 402 (see isSalonPaused): the salon is not taking bookings here.
// The booking card's 402 also keeps the salon's public contacts, so the guest can still reach it.
// A booking link passes its own guest text and the booking itself (XT-1166).
export default function SalonPaused({ salon, text, children }: { salon?: PausedSalon | null; text?: string; children?: ReactNode }) {
  const { t } = useTranslation()
  const hasContacts = Boolean(salon && (salon.address || salon.phone || salon.email))
  return (
    <section className="ui-card p-8 text-center">
      <h1 className="text-xl font-semibold">{t('public.salonPausedTitle')}</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[var(--workspace-muted)]">{text ?? t('public.salonPausedText')}</p>
      {children}
      {salon && <p className="mt-6 font-medium">{salon.name}</p>}
      {salon && hasContacts && (
        <div className="mx-auto mt-3 max-w-md text-left">
          <h2 className="text-sm font-semibold text-[var(--workspace-muted)]">{t('booking.contacts')}</h2>
          <dl className="mt-2 grid gap-2 text-sm">
            {salon.address && (
              <div>
                <dt className="text-[var(--workspace-muted)]">{t('business.address')}</dt>
                <dd>{salon.address}</dd>
              </div>
            )}
            {salon.phone && (
              <div>
                <dt className="text-[var(--workspace-muted)]">{t('clients.phone')}</dt>
                <dd><a className="text-[var(--workspace-accent)] hover:underline" href={`tel:${salon.phone}`}>{salon.phone}</a></dd>
              </div>
            )}
            {salon.email && (
              <div>
                <dt className="text-[var(--workspace-muted)]">{t('clients.email')}</dt>
                <dd><a className="text-[var(--workspace-accent)] hover:underline" href={`mailto:${salon.email}`}>{salon.email}</a></dd>
              </div>
            )}
          </dl>
        </div>
      )}
    </section>
  )
}
