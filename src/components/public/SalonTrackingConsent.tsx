import { useEffect, useId, useState } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import { loadTrackers, storeChoice, storedChoice, type SalonAnalyticsIds } from './salonTrackers'

// I5: asks the visitor before the salon's GA4 / Meta Pixel load; the choice is kept per salon in this browser.
export default function SalonTrackingConsent({ slug, analytics }: { slug: string; analytics?: SalonAnalyticsIds | null }) {
  const { t } = useTranslation()
  const titleId = useId()
  const active = Boolean(analytics && (analytics.ga4_id || analytics.meta_pixel_id))
  const [choice, setChoice] = useState<'yes' | 'no' | null>(() => storedChoice(slug))

  useEffect(() => {
    if (active && choice === 'yes' && analytics) loadTrackers(analytics)
  }, [active, choice, analytics])

  if (!active || choice !== null) return null
  const decide = (value: 'yes' | 'no') => {
    storeChoice(slug, value)
    setChoice(value)
  }
  return (
    <section
      role="region"
      aria-labelledby={titleId}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl ui-card p-4 text-sm shadow-lg"
    >
      <h2 id={titleId} className="font-semibold">{t('tracking.title')}</h2>
      <p className="mt-1 text-[var(--workspace-muted)]">{t('tracking.text')}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="ui-button ui-button-primary" onClick={() => decide('yes')}>{t('tracking.allow')}</button>
        <button type="button" className="ui-button" onClick={() => decide('no')}>{t('tracking.decline')}</button>
      </div>
    </section>
  )
}
