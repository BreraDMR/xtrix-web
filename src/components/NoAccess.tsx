import { useTranslation } from '../hooks/useTranslation'

// XT-1160: the api closed this to the person - say so, there is nothing to retry or create
export default function NoAccess() {
  const { t } = useTranslation()
  return (
    <div role="status" className="rounded-lg border border-[color-mix(in_srgb,var(--tint-amber-ink)_30%,transparent)] bg-[var(--tint-amber)] p-6 text-[var(--tint-amber-ink)]">
      {t('common.noAccess')}
    </div>
  )
}
