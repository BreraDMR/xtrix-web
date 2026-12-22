import { useTranslation } from '../../hooks/useTranslation'

// Shown when a public link answers 402 (see isSalonPaused): the salon is not taking bookings here.
export default function SalonPaused() {
  const { t } = useTranslation()
  return (
    <section className="ui-card p-8 text-center">
      <h1 className="text-xl font-semibold">{t('public.salonPausedTitle')}</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[var(--workspace-muted)]">{t('public.salonPausedText')}</p>
    </section>
  )
}
