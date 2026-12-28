import { Link } from 'react-router-dom'

import { useTranslation } from '../../hooks/useTranslation'
import Card from '../../ui/Card'

// The accounts are connected on this page; which message goes where is chosen on the messaging tab (XT-1228)
export default function MessageRoutesLink() {
  const { t } = useTranslation()
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('messageRoutes.cardTitle')}</h2>
      <p className="max-w-2xl text-sm text-[var(--workspace-muted)]">
        {t('messageRoutes.cardText')}{' '}
        <Link to="/app/subscription?tab=messaging" className="font-medium text-[var(--workspace-accent)] underline underline-offset-4">
          {t('messageRoutes.cardLink')}
        </Link>
      </p>
    </Card>
  )
}
