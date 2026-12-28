import { Link } from 'react-router-dom'
import { useTranslation } from '../../hooks/useTranslation'
import type { WorkspaceAccess } from '../../hooks/useWorkspaceAccess'
import { SUPPORT_EMAIL } from '../../utils/support'

// while online payment is off, the owner is told to write to us this many days before the trial ends
const TRIAL_LAST_DAYS = 3

export default function AccessNotice({ access }: { access: WorkspaceAccess }) {
  const { t, locale } = useTranslation()
  const end = access.crm_mode === 'read_only' ? access.read_only_until : access.trial_end
  // a day and a minute are enough here - seconds just read like a countdown
  const date = end
    ? new Date(end).toLocaleString(locale === 'cs' ? 'cs-CZ' : locale, { dateStyle: 'long', timeStyle: 'short' })
    : ''
  const message = access.crm_mode === 'blocked' ? t('pilot.blocked')
    : access.crm_mode === 'read_only' ? (date ? t('pilot.readOnly').replace('{date}', date) : t('pilot.readOnlyInvoice'))
      : access.trial_end ? t('pilot.active').replace('{date}', date) : null
  if (!message) return null
  const trialEnding = access.crm_mode === 'full' && !!access.trial_end
    && new Date(access.trial_end).getTime() - Date.now() < TRIAL_LAST_DAYS * 86_400_000
  // no online payment yet: we connect the salon by hand after an email (XT-1222)
  const writeToUs = access.can_manage_billing && !access.checkout_available && (access.crm_mode !== 'full' || trialEnding)
  const mail = <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-4">{SUPPORT_EMAIL}</a>
  return <div role="status" className="crm-access" data-mode={access.crm_mode}>
    <p>
      {message}
      {access.crm_mode === 'blocked' && access.can_manage_billing
        ? <>{' '}{t(writeToUs ? 'pilot.contactToContinueDataKept' : 'pilot.dataKept')} {mail}</>
        : writeToUs && <>{' '}{t('pilot.contactToContinue')} {mail}</>}
    </p>
    {access.crm_mode === 'read_only' && access.can_manage_billing && (
      <Link to="/app/settings#settings-leave" className="shrink-0 font-medium underline underline-offset-4">{t('salonExit.export')}</Link>
    )}
    <Link to="/app/subscription" className="shrink-0 font-medium underline underline-offset-4">{t('subscription.title')}</Link>
  </div>
}
