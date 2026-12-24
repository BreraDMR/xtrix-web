import { useQuery } from '@tanstack/react-query'
import visitorApi, { visitorKey } from '../../api/visitorClient'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import LoadingSpinner from '../../components/LoadingSpinner'
import { Notice, VisitorShell } from '../../components/visitor/VisitorUi'
import { useTranslation } from '../../hooks/useTranslation'
import { formatMoney } from '../../utils/currency'

type Wallet = Schema<'VisitorWalletOut'>
type Salon = Schema<'VisitorWalletSalon'>
type Certificate = Schema<'ClientPortalCertificateOut'>

const STATUS: Record<string, TranslationKey> = {
  active: 'visitor.wallet.active',
  exhausted: 'visitor.wallet.exhausted',
  expired: 'visitor.wallet.expired',
  cancelled: 'visitor.wallet.cancelled',
}

// W87: the same wallet as the app's screen (GET /visitor/wallet): by salon the points, cashback by currency,
// loyalty level and gift certificates of this visitor.
export default function VisitorWallet() {
  const { t, locale } = useTranslation()
  const wallet = useQuery<Wallet>({
    queryKey: visitorKey('wallet'),
    retry: false,
    queryFn: async ({ signal }) => (await visitorApi.get<Wallet>('/visitor/wallet', { signal })).data,
  })
  const fill = (key: TranslationKey, values: Record<string, string>) =>
    Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, value), t(key))

  const certificate = (item: Certificate) => {
    const left = item.kind === 'package'
      ? fill('visitor.wallet.visitsLeft', { left: String(item.visits_remaining), total: String(item.visits_total) })
      : fill('visitor.wallet.moneyLeft', { left: formatMoney(Number(item.money_balance), item.currency), total: formatMoney(Number(item.face_value), item.currency) })
    const until = new Date(item.expires_at).toLocaleDateString(locale, { dateStyle: 'medium' })
    const status = STATUS[item.status] ? t(STATUS[item.status]) : item.status
    return <li key={item.id} className="rounded-xl border border-[var(--workspace-line)] p-3 text-sm">
      <p className="font-medium text-[var(--workspace-ink)]">{item.offer_name}</p>
      <p className="text-[var(--workspace-ink)]">{left}</p>
      <p className="text-[var(--workspace-muted)]">{status} · {fill('visitor.wallet.validUntil', { date: until })}</p>
      <p className="text-[var(--workspace-muted)]">{fill('visitor.wallet.code', { last4: item.code_last4 })}</p>
      {item.role === 'buyer' && item.recipient_name && <p className="text-[var(--workspace-muted)]">{fill('visitor.wallet.boughtFor', { name: item.recipient_name })}</p>}
    </li>
  }

  const salon = (item: Salon) => {
    const headingId = `visitor-wallet-${item.business_id}`
    const balances = (item.cashback_balances ?? []).filter(balance => Number(balance.amount ?? 0) !== 0)
    const certificates = item.certificates ?? []
    const empty = !item.points && balances.length === 0 && !item.level_name && certificates.length === 0
    return <section key={item.business_id} aria-labelledby={headingId} className="ui-card rounded-2xl p-5">
      <h2 id={headingId} className="mb-3 text-base font-semibold text-[var(--workspace-ink)] [overflow-wrap:anywhere]">{item.business_name}</h2>
      {empty ? <p className="text-sm text-[var(--workspace-muted)]">{t('visitor.wallet.empty')}</p> : <div className="grid gap-2 text-sm">
        {item.points ? <p>{fill('visitor.wallet.points', { value: String(item.points) })}</p> : null}
        {balances.map(balance => <p key={balance.currency ?? 'unknown'}>
          {fill('visitor.wallet.cashback', { value: balance.currency ? formatMoney(Number(balance.amount), balance.currency) : Number(balance.amount).toFixed(2) })}
        </p>)}
        {item.level_name && <p>{fill('visitor.wallet.level', { value: item.level_name })}</p>}
        {item.level_benefits && <p className="text-[var(--workspace-muted)]">{item.level_benefits}</p>}
        {certificates.length > 0 && <ul className="mt-1 grid gap-2">{certificates.map(certificate)}</ul>}
      </div>}
    </section>
  }

  return <VisitorShell title={t('visitor.wallet.title')}>
    {wallet.isPending ? <div className="py-12"><LoadingSpinner /></div>
      : wallet.isError ? <Notice tone="error">
        <p>{apiErrorMessage(wallet.error, t('common.loadError'))}</p>
        <Button variant="secondary" className="mt-3" onClick={() => void wallet.refetch()}>{t('common.retry')}</Button>
      </Notice>
        : wallet.data.salons.length === 0 ? <p className="text-sm text-[var(--workspace-muted)]">{t('visitor.wallet.empty')}</p>
          : <div className="space-y-4">{wallet.data.salons.map(salon)}</div>}
  </VisitorShell>
}
