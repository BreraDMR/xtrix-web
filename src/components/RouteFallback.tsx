import LoadingSpinner from './LoadingSpinner'
import { useTranslation } from '../hooks/useTranslation'

// Shown for the moment a page's code is loading.
export default function RouteFallback() {
  const { t } = useTranslation()
  return <div role="status" aria-label={t('common.loading')} className="flex min-h-[40vh] items-center justify-center">
    <LoadingSpinner size="lg" />
  </div>
}
