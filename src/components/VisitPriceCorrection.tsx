import { useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import type { Schema } from '../api/types'
import { useTranslation } from '../hooks/useTranslation'
import { CURRENCIES, formatMoney } from '../utils/currency'
import Button from '../ui/Button'

type Quote = Schema<'VisitPriceQuoteOut'>
type Correction = Schema<'VisitPriceCorrectionOut'>
type Action = 'retained' | 'refund_due'

// what the api takes: no sign, at most two decimals; a comma is fine to type
const PRICE = /^\d{1,8}(\.\d{1,2})?$/
const normalise = (value: string) => value.trim().replace(',', '.')

function newKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return `price-${crypto.randomUUID()}`
  return `price-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

interface Props {
  visitId: number
  // saving the form was refused: the visit has money on it, the price changes only by a correction
  needed: boolean
  // the single price typed in the form, carried over when the visit has one item
  proposedTotal?: number
  serviceName: (serviceId: number | null | undefined) => string | undefined
  onCorrected: (quote: Quote) => void
}

// W81: the price of a visit that already has payments, bonuses or a gift on it (decision 29.10) changes only
// through POST /visits/{id}/price-corrections. The old money stays as it was; the correction only records
// the new price and whether the old payment is kept or due back. Hidden without access to the visit's money
// (the routes answer 403) and when there is nothing to correct and nothing corrected before.
export default function VisitPriceCorrection({ visitId, needed, proposedTotal, serviceName, onCorrected }: Props) {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const historyKey = ['visit-price-corrections', visitId]
  const history = useQuery<Correction[] | null>({
    queryKey: historyKey,
    queryFn: async () => {
      try {
        return (await api.get<Correction[]>(`/visits/${visitId}/price-corrections`)).data
      } catch {
        return null
      }
    },
    retry: false,
  })
  const [quote, setQuote] = useState<Quote | null>(null)
  const [prices, setPrices] = useState<string[]>([])
  const [currency, setCurrency] = useState('')
  const [reason, setReason] = useState('')
  const [action, setAction] = useState<Action>('retained')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const key = useRef('')

  const list = history.data
  if (!Array.isArray(list)) return null
  if (!needed && list.length === 0) return null

  const open = async () => {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.get<Quote>(`/visits/${visitId}/price`)
      const single = data.items.length <= 1 && proposedTotal !== undefined && Number.isFinite(proposedTotal)
      setPrices(data.items.length === 0
        ? [single ? String(proposedTotal) : data.total ?? '']
        : data.items.map((item) => (single ? String(proposedTotal) : item.price ?? '')))
      setCurrency(data.currency ?? '')
      setReason('')
      setAction('retained')
      key.current = newKey()
      setQuote(data)
    } catch (err) {
      setError(apiErrorMessage(err, t('visits.priceCorrection.failed')))
    } finally {
      setBusy(false)
    }
  }

  const values = prices.map(normalise)
  const pricesValid = values.length > 0 && values.every((value) => PRICE.test(value))
  const valid = pricesValid && Boolean(currency) && reason.trim().length >= 3

  const submit = async () => {
    if (!quote || !valid) return
    setBusy(true)
    setError('')
    try {
      const body = {
        currency,
        expected_quote: quote.expected_quote,
        ...(quote.items.length === 0
          ? { legacy_price: values[0] }
          : { items: quote.items.map((item, index) => ({ item_id: item.item_id, price: values[index] })) }),
        reason: reason.trim(),
        prior_payment_action: action,
        idempotency_key: key.current,
      }
      const { data } = await api.post<Schema<'VisitPriceCorrectionResultOut'>>(`/visits/${visitId}/price-corrections`, body)
      setQuote(null)
      // W82: the payment summary depends on the price
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: historyKey }),
        queryClient.invalidateQueries({ queryKey: ['visit-settlement', visitId] }),
      ])
      onCorrected(data.quote)
    } catch (err) {
      setError(apiErrorMessage(err, t('visits.priceCorrection.failed')))
    } finally {
      setBusy(false)
    }
  }

  const money = (value: string | null, code: string | null) =>
    value == null ? '—' : code ? formatMoney(Number(value), code) : Number(value).toFixed(2)
  const when = (value: string) => new Date(value).toLocaleDateString(locale, { dateStyle: 'medium' })
  const priceLabel = (index: number) => {
    const item = quote?.items[index]
    if (!item) return t('visits.priceCorrection.newPrice')
    const name = serviceName(item.service_id) ?? t('visits.priceCorrection.item').replace('{n}', String(index + 1))
    return t('visits.priceCorrection.itemPrice').replace('{service}', name)
  }
  const currencies = currency && !CURRENCIES.includes(currency as never) ? [currency, ...CURRENCIES] : CURRENCIES

  return (
    <fieldset className="rounded-[var(--radius-control)] border border-[var(--workspace-line)] p-3">
      <legend className="px-1 text-sm font-medium text-[var(--workspace-ink)]">{t('visits.priceCorrection.title')}</legend>
      {needed && <p className="mb-2 text-sm text-[var(--workspace-muted)]">{t('visits.priceCorrection.needed')}</p>}
      {list.length > 0 && (
        <ul className="mb-2 grid gap-1 text-sm text-[var(--workspace-ink)]">
          {list.map((row) => (
            <li key={row.id}>
              {when(row.created_at)}: {money(row.old_total, row.old_currency)} → {money(row.new_total, row.new_currency)}
              {' · '}
              {row.prior_payment_action === 'refund_due' ? t('visits.priceCorrection.refundDue') : t('visits.priceCorrection.kept')}
              {' · '}
              <span className="text-[var(--workspace-muted)]">{row.reason}</span>
            </li>
          ))}
        </ul>
      )}
      {quote ? (
        <div className="grid max-w-md gap-3">
          {prices.map((value, index) => {
            const id = `price-correction-${visitId}-${index}`
            const bad = value.trim() !== '' && !PRICE.test(normalise(value))
            return (
              <div key={id} className="grid gap-1">
                <label htmlFor={id} className="text-sm font-medium text-[var(--workspace-ink)]">{priceLabel(index)}</label>
                <input
                  id={id} type="text" inputMode="decimal" value={value} aria-invalid={bad}
                  onChange={(e) => setPrices((prev) => prev.map((old, i) => (i === index ? e.target.value : old)))}
                  className="ui-input w-40"
                />
              </div>
            )
          })}
          {values.some((value, index) => prices[index].trim() !== '' && !PRICE.test(value)) && (
            <p className="text-xs text-[var(--tint-red-ink)]">{t('visits.priceCorrection.priceInvalid')}</p>
          )}
          <div className="grid gap-1">
            <label htmlFor={`price-correction-${visitId}-currency`} className="text-sm font-medium text-[var(--workspace-ink)]">
              {t('visits.priceCorrection.currency')}
            </label>
            <select
              id={`price-correction-${visitId}-currency`} value={currency} onChange={(e) => setCurrency(e.target.value)}
              className="ui-input w-40"
            >
              {!currency && <option value="">—</option>}
              {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
            </select>
          </div>
          <div className="grid gap-1">
            <label htmlFor={`price-correction-${visitId}-reason`} className="text-sm font-medium text-[var(--workspace-ink)]">
              {t('visits.priceCorrection.reason')}
            </label>
            <input
              id={`price-correction-${visitId}-reason`} type="text" maxLength={500} value={reason}
              onChange={(e) => setReason(e.target.value)} className="ui-input"
            />
          </div>
          <div role="radiogroup" aria-label={t('visits.priceCorrection.paidBefore')} className="grid gap-1 text-sm">
            <p className="font-medium text-[var(--workspace-ink)]">{t('visits.priceCorrection.paidBefore')}</p>
            <label className="flex items-start gap-2">
              <input type="radio" name={`price-correction-${visitId}-action`} checked={action === 'retained'} onChange={() => setAction('retained')} />
              {t('visits.priceCorrection.keep')}
            </label>
            <label className="flex items-start gap-2">
              <input type="radio" name={`price-correction-${visitId}-action`} checked={action === 'refund_due'} onChange={() => setAction('refund_due')} />
              {t('visits.priceCorrection.refund')}
            </label>
          </div>
          <div className="flex gap-2">
            <Button type="button" disabled={busy || !valid} onClick={() => void submit()}>{t('visits.priceCorrection.save')}</Button>
            <Button type="button" variant="secondary" disabled={busy} onClick={() => { setQuote(null); setError('') }}>
              {t('visits.priceCorrection.cancel')}
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <Button type="button" variant={needed ? 'primary' : 'secondary'} disabled={busy} onClick={() => void open()}>
            {t('visits.priceCorrection.open')}
          </Button>
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </fieldset>
  )
}
