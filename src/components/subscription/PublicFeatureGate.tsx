import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useOffers } from '../../hooks/useOffers'
import { useTranslation } from '../../hooks/useTranslation'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'
import PublicShell from '../public/PublicShell'

export default function PublicFeatureGate({ children, feature }: { children: ReactNode; feature: 'email' | 'payments' | 'forms' }) {
  const { t } = useTranslation()
  const catalog = useOffers()
  if (catalog.isLoading) return <LoadingSpinner />
  if (catalog.isError) return <QueryError retry={catalog.refetch} />
  if (!catalog.data) return null
  const unavailable = feature === 'email' ? !catalog.data.email_available : catalog.data.pilot_mode
  if (!unavailable) return <>{children}</>
  const email = feature === 'email'
  // PublicShell already prints the brand above the title, so the title says what this page is.
  return (
    <PublicShell title={t(email ? 'pilot.emailUnavailableTitle' : 'pilot.unavailableTitle')} width="2xl">
      <section className="ui-card p-8">
        <p role="status" className="text-[var(--workspace-muted)]">{t(email ? 'pilot.emailUnavailable' : 'pilot.unavailable')}</p>
        <Link to="/login" className="mt-6 ui-button ui-button-primary">{t('forgot.backToLogin')}</Link>
      </section>
    </PublicShell>
  )
}
