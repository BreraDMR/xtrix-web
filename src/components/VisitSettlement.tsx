import { useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import type { Schema } from '../api/types'
import type { TranslationKey } from '../i18n/translations'
import { useTranslation } from '../hooks/useTranslation'
import { formatMoney } from '../utils/currency'
import Button from '../ui/Button'

type Settlement = Schema<'VisitSettlementOut'>
type Entry = Schema<'VisitSettlementEntryOut'>
type Kind = 'manual_receipt' | 'manual_refund' | 'charge'

// the same key is refreshed by VisitPriceCorrection (W81) after a new price
const settlementKey = (visitId: number) => ['visit-settlement', visitId] as const
const entriesKey = (visitId: number) => ['visit-settlement-entries', visitId] as const

// above zero, at most two decimals; a comma is fine to type
const AMOUNT = /^\d{1,8}(\.\d{1,2})?$/
const normalise = (value: string) => value.trim().replace(',', '.')
const positive = (value: string | null | undefined) => value != null && Number(value) > 0
const nonZero = (value: string | null | undefined) => value != null && Number(value) !== 0

function newKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return `entry-${crypto.randomUUID()}`
  return `entry-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

const KIND_LABEL: Record<Kind, TranslationKey> = {
  manual_receipt: 'visits.settlement.kindReceipt',
  manual_refund: 'visits.settlement.kindRefund',
  charge: 'visits.settlement.kindCharge',
}

// W82: what was paid on the visit and what is left, in the visit's own currency (GET /visits/{id}/settlement),
// and exact amounts written down by hand: received, refunded, charged extra (settlement-entries). Entries only
// record money, they never move it; a mistake is fixed with another entry. Hidden without access to the visit's
// money (403) and on visits that are not completed and have no money on them.
export default function VisitSettlement({ visitId, completed }: { visitId: number; completed: boolean }) {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const settlement = useQuery<Settlement | null>({
    queryKey: settlementKey(visitId),
    queryFn: async () => {
      try {
        return (await api.get<Settlement>(`/visits/${visitId}/settlement`)).data
      } catch {
        return null
      }
    },
    retry: false,
  })
  const entries = useQuery<Entry[]>({
    queryKey: entriesKey(visitId),
    queryFn: async () => (await api.get<Entry[]>(`/visits/${visitId}/settlement-entries`)).data,
    enabled: Boolean(settlement.data),
    retry: false,
  })
  const [form, setForm] = useState(false)
  const [kind, setKind] = useState<Kind>('manual_receipt')
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')
  const [reference, setReference] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const key = useRef('')

  const data = settlement.data
  if (!data) return null
  const list = entries.data ?? []
  const hasMoney = data.manual_payment_recorded || list.length > 0 || [data.provider_received, data.manual_received,
    data.charges, data.gift_money_coverage].some(positive)
  if (!completed && !hasMoney) return null

  const code = data.currency
  const money = (value: string | null) => (value == null ? '—' : code ? formatMoney(Number(value), code) : Number(value).toFixed(2))
  const suggested = (next: Kind) =>
    next === 'manual_receipt' && positive(data.outstanding) ? Number(data.outstanding).toFixed(2)
      : next === 'manual_refund' && positive(data.overpayment) ? Number(data.overpayment).toFixed(2) : ''

  const open = () => {
    setKind('manual_receipt')
    setAmount(suggested('manual_receipt'))
    setReason('')
    setReference('')
    setError('')
    key.current = newKey()
    setForm(true)
  }
  const pickKind = (next: Kind) => {
    setKind(next)
    setAmount(suggested(next))
  }

  const value = normalise(amount)
  const valid = AMOUNT.test(value) && Number(value) > 0 && reason.trim().length >= 3

  const submit = async () => {
    if (!valid || !code) return
    setBusy(true)
    setError('')
    try {
      await api.post<Schema<'VisitSettlementEntryResultOut'>>(`/visits/${visitId}/settlement-entries`, {
        kind,
        amount: value,
        currency: code,
        reason: reason.trim(),
        ...(reference.trim() ? { reference: reference.trim() } : {}),
        idempotency_key: key.current,
      })
      setForm(false)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: settlementKey(visitId) }),
        queryClient.invalidateQueries({ queryKey: entriesKey(visitId) }),
      ])
    } catch (err) {
      setError(apiErrorMessage(err, t('visits.settlement.failed')))
    } finally {
      setBusy(false)
    }
  }

  const rows: [TranslationKey, string][] = []
  if (data.gross_quote != null) rows.push(['visits.settlement.price', money(data.gross_quote)])
  if (positive(data.loyalty_discount)) rows.push(['visits.settlement.bonuses', `−${money(data.loyalty_discount)}`])
  if (positive(data.charges)) rows.push(['visits.settlement.charges', money(data.charges)])
  if (positive(data.gift_money_coverage)) rows.push(['visits.settlement.gift', money(data.gift_money_coverage)])
  if (nonZero(data.provider_net)) rows.push(['visits.settlement.online', money(data.provider_net)])
  if (positive(data.manual_received)) rows.push(['visits.settlement.received', money(data.manual_received)])
  if (positive(data.manual_refunded)) rows.push(['visits.settlement.refunded', money(data.manual_refunded)])
  const when = (value: string) => new Date(value).toLocaleDateString(locale, { dateStyle: 'medium' })
  const id = (name: string) => `visit-settlement-${visitId}-${name}`

  return (
    <fieldset className="rounded-[var(--radius-control)] border border-[var(--workspace-line)] p-3">
      <legend className="px-1 text-sm font-medium text-[var(--workspace-ink)]">{t('visits.settlement.title')}</legend>
      <dl className="grid max-w-md grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-sm">
        {rows.map(([label, amountText]) => (
          <div key={label} className="contents">
            <dt className="text-[var(--workspace-muted)]">{t(label)}</dt>
            <dd className="text-right tabular-nums text-[var(--workspace-ink)]">{amountText}</dd>
          </div>
        ))}
        {data.outstanding != null && (
          positive(data.outstanding) ? (
            <div className="contents font-medium">
              <dt className="text-[var(--workspace-ink)]">{t('visits.settlement.outstanding')}</dt>
              <dd className="text-right tabular-nums text-[var(--tint-red-ink)]">{money(data.outstanding)}</dd>
            </div>
          ) : positive(data.overpayment) ? (
            <div className="contents font-medium">
              <dt className="text-[var(--workspace-ink)]">{t('visits.settlement.overpayment')}</dt>
              <dd className="text-right tabular-nums text-[var(--workspace-ink)]">{money(data.overpayment)}</dd>
            </div>
          ) : (
            <dt className="col-span-2 font-medium text-[var(--tint-green-ink)]">{t('visits.settlement.paid')}</dt>
          )
        )}
      </dl>
      {data.manual_payment_recorded && <p className="mt-2 text-sm text-[var(--workspace-muted)]">{t('visits.settlement.marker')}</p>}
      {data.outstanding == null && data.message && <p className="mt-2 text-sm text-[var(--workspace-muted)]">{data.message}</p>}
      {list.length > 0 && (
        <ul className="mt-2 grid gap-1 text-sm text-[var(--workspace-ink)]">
          {list.map((row) => (
            <li key={row.id}>
              {when(row.created_at)}: {t(KIND_LABEL[row.kind as Kind] ?? 'visits.settlement.kindReceipt')} {formatMoney(Number(row.amount), row.currency)}
              <span className="text-[var(--workspace-muted)]"> · {row.reason}{row.reference ? ` · ${row.reference}` : ''}</span>
            </li>
          ))}
        </ul>
      )}
      {code && (form ? (
        <div className="mt-3 grid max-w-md gap-3">
          <div className="grid gap-1">
            <label htmlFor={id('kind')} className="text-sm font-medium text-[var(--workspace-ink)]">{t('visits.settlement.kind')}</label>
            <select id={id('kind')} value={kind} onChange={(e) => pickKind(e.target.value as Kind)} className="ui-input">
              {(Object.keys(KIND_LABEL) as Kind[]).map((option) => <option key={option} value={option}>{t(KIND_LABEL[option])}</option>)}
            </select>
          </div>
          <div className="grid gap-1">
            <label htmlFor={id('amount')} className="text-sm font-medium text-[var(--workspace-ink)]">
              {t('visits.settlement.amount').replace('{currency}', code)}
            </label>
            <input
              id={id('amount')} type="text" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)}
              aria-invalid={amount.trim() !== '' && !AMOUNT.test(value)} className="ui-input w-40"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor={id('reason')} className="text-sm font-medium text-[var(--workspace-ink)]">{t('visits.settlement.reason')}</label>
            <input id={id('reason')} type="text" maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} className="ui-input" />
          </div>
          <div className="grid gap-1">
            <label htmlFor={id('reference')} className="text-sm font-medium text-[var(--workspace-ink)]">{t('visits.settlement.reference')}</label>
            <input id={id('reference')} type="text" maxLength={120} value={reference} onChange={(e) => setReference(e.target.value)} className="ui-input w-48" />
          </div>
          <p className="text-xs text-[var(--workspace-muted)]">{t('visits.settlement.appendOnly')}</p>
          <div className="flex gap-2">
            <Button type="button" disabled={busy || !valid} onClick={() => void submit()}>{t('visits.settlement.save')}</Button>
            <Button type="button" variant="secondary" disabled={busy} onClick={() => { setForm(false); setError('') }}>
              {t('visits.settlement.cancel')}
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-3">
          <Button type="button" variant="secondary" onClick={open}>{t('visits.settlement.open')}</Button>
        </div>
      ))}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </fieldset>
  )
}
