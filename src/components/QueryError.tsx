import { apiErrorStatus } from '../api/errors'
import { useTranslation } from '../hooks/useTranslation'
import NoAccess from './NoAccess'

// pass the query's error: a 403 is "no access", not a failure to retry (XT-1160)
export default function QueryError({ retry, error }: { retry: () => unknown; error?: unknown }) {
  const { t } = useTranslation()
  if (error !== undefined && apiErrorStatus(error) === 403) return <NoAccess />
  return (
    <div role="alert" className="rounded-lg border border-[color-mix(in_srgb,var(--tint-red-ink)_25%,transparent)] bg-[var(--tint-red)] p-6 text-[var(--tint-red-ink)]">
      <p>{t('common.loadError')}</p>
      <button type="button" onClick={() => void retry()} className="mt-3 ui-button ui-button-danger">
        {t('common.retry')}
      </button>
    </div>
  )
}
