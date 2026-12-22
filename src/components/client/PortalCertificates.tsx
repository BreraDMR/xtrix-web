import { INTL_LOCALE } from '../booking/intl'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import type { ClientPortalCertificateOut } from '../../api/types'
import StatusBadge, { type StatusTone } from '../../ui/StatusBadge'
import { formatCurrency, type Currency } from '../../utils/currency'

const STATUS: Record<string, { key: TranslationKey; tone: StatusTone }> = {
  active: { key: 'portal.certificates.status.active', tone: 'success' },
  exhausted: { key: 'portal.certificates.status.exhausted', tone: 'neutral' },
  expired: { key: 'portal.certificates.status.expired', tone: 'neutral' },
  cancelled: { key: 'portal.certificates.status.cancelled', tone: 'danger' },
}

/** The client's certificates and visit packages; the full code never reaches the portal. */
export default function PortalCertificates({ items }: { items: ClientPortalCertificateOut[] }) {
  const { t, locale } = useTranslation()
  const date = new Intl.DateTimeFormat(INTL_LOCALE[locale], { dateStyle: 'medium' })
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => {
        const status = STATUS[item.status]
        const currency = item.currency as Currency
        const left = item.kind === 'package'
          ? t('portal.certificates.visitsLeft')
            .replace('{left}', String(item.visits_remaining))
            .replace('{total}', String(item.visits_total))
          : t('portal.certificates.moneyLeft')
            .replace('{left}', formatCurrency(item.money_balance, currency))
            .replace('{total}', formatCurrency(item.face_value, currency))
        return (
          <li key={item.id} className="rounded-2xl border border-[var(--workspace-line)] p-3 text-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium">{item.offer_name}</p>
                <p className="text-xs text-[var(--workspace-muted)]">
                  {t(item.kind === 'package' ? 'portal.certificates.kind.package' : 'portal.certificates.kind.money')}
                </p>
              </div>
              <StatusBadge tone={status?.tone ?? 'neutral'}>{status ? t(status.key) : item.status}</StatusBadge>
            </div>
            <p className="mt-2 font-semibold tabular-nums">{left}</p>
            <p className="mt-1 text-xs text-[var(--workspace-muted)]">
              <span>{t('portal.certificates.validUntil').replace('{date}', date.format(new Date(item.expires_at)))}</span>
              {' · '}
              <span>{t('portal.certificates.code').replace('{last4}', item.code_last4)}</span>
            </p>
            {item.role === 'buyer' && item.recipient_name && (
              <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                {t('portal.certificates.boughtFor').replace('{name}', item.recipient_name)}
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}
