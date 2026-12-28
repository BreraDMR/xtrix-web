import { useEffect, useId, useRef, useState } from 'react'

import api from '../../api/client'
import { apiErrorCode, apiErrorMessage, apiErrorStatus } from '../../api/errors'
import type { Schema } from '../../api/types'
import { rememberBalance, type SmsPayment, type SmsState } from '../../hooks/useSalonSms'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import { SUPPORT_EMAIL } from '../../utils/support'
import SmsHistory from './SmsHistory'

const newKey = () => `sms-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`

export function SmsPaymentNotice({ payment }: { payment: SmsPayment }) {
  const { t } = useTranslation()
  if (!payment) return null
  const tone = payment === 'canceled' ? 'bg-[var(--workspace-fill)] text-[var(--workspace-ink)]'
    : payment === 'late' ? 'bg-[var(--tint-amber)] text-[var(--tint-amber-ink)]'
      : 'bg-[var(--tint-green)] text-[var(--tint-green-ink)]'
  return <p role="status" className={`rounded-xl p-4 text-sm font-medium ${tone}`}>
    {t(`smsPacks.${payment}`).replace('{email}', SUPPORT_EMAIL)}
  </p>
}

/** The salon's prepaid SMS: what is left, the packs on sale and the history (XT-1229, XT-1230). */
export default function SmsPacks({ sms }: { sms: SmsState }) {
  const { t, locale } = useTranslation()
  const reasonId = useId()
  const [buying, setBuying] = useState<string | null>(null)
  const [error, setError] = useState('')
  const busy = useRef(false)
  // One key per attempt: a second click or a retry after a lost answer opens the same payment, not another one.
  const keys = useRef<Record<string, string>>({})

  useEffect(() => {
    // "Back" from Stripe can bring this very page out of the browser's cache, with the button still waiting
    const restored = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      busy.current = false
      keys.current = {}
      setBuying(null)
    }
    window.addEventListener('pageshow', restored)
    return () => window.removeEventListener('pageshow', restored)
  }, [])

  const buy = async (code: string) => {
    if (busy.current) return
    busy.current = true
    setBuying(code)
    setError('')
    try {
      const body = { pack: code, client_request_id: keys.current[code] ??= newKey() } as Schema<'SmsCheckoutIn'>
      const { data } = await api.post<Schema<'SmsCheckoutOut'>>('/businesses/me/sms/checkout', body)
      rememberBalance(sms.parts_left)
      // stays busy: the browser is already leaving
      window.location.assign(data.url)
    } catch (err) {
      const status = apiErrorStatus(err)
      // a clear "no" ends the attempt; after no answer or a 5xx the payment may exist, so the key is kept
      if (status !== undefined && status < 500) delete keys.current[code]
      // Stripe being down comes as an english sentence without a code
      setError(status === 503 && !apiErrorCode(err) ? t('subscription.checkoutUnavailable') : apiErrorMessage(err, t('smsPacks.buyFailed')))
      busy.current = false
      setBuying(null)
    }
  }

  const count = new Intl.NumberFormat(locale)
  const money = (value: number, currency: string, digits: number) => new Intl.NumberFormat(locale, {
    style: 'currency', currency, minimumFractionDigits: digits, maximumFractionDigits: 2,
  }).format(value)
  const notice: { key: TranslationKey; tone: string } | null =
    sms.own_account ? { key: 'smsPacks.ownAccount', tone: 'bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent-ink)]' }
      : sms.parts_left <= 0 && sms.full_level > 0 ? { key: 'smsPacks.empty', tone: 'bg-[var(--tint-red)] text-[var(--tint-red-ink)]' }
        : sms.parts_left <= 0 ? { key: 'smsPacks.none', tone: 'bg-[var(--workspace-fill)] text-[var(--workspace-ink)]' }
          : sms.low ? { key: 'smsPacks.low', tone: 'bg-[var(--tint-amber)] text-[var(--tint-amber-ink)]' } : null

  return <Card className="min-w-0 p-5 sm:p-6">
    <h2 className="text-lg font-semibold text-[var(--workspace-ink)]">SMS</h2>
    <dl className="mt-4 grid grid-cols-2 gap-3">
      <div className="rounded-xl bg-[var(--workspace-fill)] p-4">
        <dt className="text-[13px] text-[var(--workspace-muted)]">{t('smsPacks.left')}</dt>
        <dd className="mt-1 text-2xl font-semibold tabular-nums text-[var(--workspace-ink)]">{count.format(sms.parts_left)}</dd>
      </div>
      <div className="rounded-xl bg-[var(--workspace-fill)] p-4">
        <dt className="text-[13px] text-[var(--workspace-muted)]">{t('smsPacks.spent')}</dt>
        <dd className="mt-1 text-2xl font-semibold tabular-nums text-[var(--workspace-ink)]">{count.format(sms.spent_30d)}</dd>
      </div>
    </dl>
    {notice && <p className={`mt-3 rounded-xl p-4 text-sm ${notice.tone}`}>{t(notice.key)}</p>}
    {!sms.delivery_enabled && <p className="mt-3 text-sm text-[var(--workspace-muted)]">{t('smsPacks.deliveryOff')}</p>}

    <h3 id="sms-packs" className="mt-6 scroll-mt-20 font-semibold text-[var(--workspace-ink)]">{t('smsPacks.title')}</h3>
    <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('smsPacks.forever')} {t('smsPacks.finalPrice')}</p>
    {!sms.checkout_available && <p id={reasonId} className="mt-3 text-sm text-[var(--tint-amber-ink)]">{t('smsPacks.closed')}</p>}
    <ul className="mt-4 grid gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
      {sms.packs.map((pack) => <li key={pack.code} className="flex min-w-0 flex-col rounded-xl border border-[var(--workspace-line)] p-4">
        <p className="font-semibold text-[var(--workspace-ink)]">{count.format(pack.parts)} SMS</p>
        <p className="mt-2 text-xl font-semibold tabular-nums text-[var(--workspace-ink)]">
          {money(Number(pack.price), pack.currency, Number.isInteger(Number(pack.price)) ? 0 : 2)}
        </p>
        <p className="mb-4 mt-1 text-[13px] text-[var(--workspace-muted)]">
          {t('smsPacks.each').replace('{price}', money(Number(pack.price) / pack.parts, pack.currency, 2))}
        </p>
        <Button className="mt-auto w-full" disabled={!sms.checkout_available || buying !== null}
          aria-label={`${t('smsPacks.buy')} ${count.format(pack.parts)} SMS`}
          aria-describedby={sms.checkout_available ? undefined : reasonId}
          onClick={() => void buy(pack.code)}>
          {buying === pack.code ? t('smsPacks.opening') : t('smsPacks.buy')}
        </Button>
      </li>)}
    </ul>
    {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}

    <SmsHistory />
  </Card>
}
