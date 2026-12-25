import { useId, useState } from 'react'

import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import { useTranslation } from '../hooks/useTranslation'
import { dayNoon } from '../utils/dates'
import Button from '../ui/Button'

type Method = 'cash' | 'card' | 'transfer' | 'other'

interface Payout {
  id: number
  amount: number
  payment_date: string
  payment_method: Method
  status: 'completed' | 'pending' | 'failed' | 'reversed'
  notes?: string | null
}

// above zero, at most two decimals; a comma is fine to type
const AMOUNT = /^\d{1,8}(\.\d{1,2})?$/
const normalise = (value: string) => value.trim().replace(',', '.')
// the local calendar day of a stored payout date, for the date input
const localDay = (iso: string) => {
  const date = new Date(iso)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// W83: a payout recorded as pending (or failed) could only sit there. The api lets such a payout be marked paid,
// changed or deleted. XT-1159: a completed one is reversed with a reason (it stays in the history, its expense goes
// away) and the right one is recorded anew; a reversed one has no actions.
export default function PendingPaymentActions({ employeeId, salaryId, payment, onChanged }: {
  employeeId: number
  salaryId: number
  payment: Payout
  onChanged: () => void
}) {
  const { t } = useTranslation()
  const fid = useId()
  const [editing, setEditing] = useState(false)
  const [amount, setAmount] = useState('')
  const [day, setDay] = useState('')
  const [method, setMethod] = useState<Method>('cash')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [reversing, setReversing] = useState(false)
  const [reason, setReason] = useState('')

  if (payment.status === 'reversed') return null
  const url = `/employees/${employeeId}/salary/${salaryId}/payments/${payment.id}`

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
      setEditing(false)
      setReversing(false)
      onChanged()
    } catch (err) {
      setError(apiErrorMessage(err, t('common.error_saving')))
    } finally {
      setBusy(false)
    }
  }

  const startEdit = () => {
    setAmount(String(payment.amount))
    setDay(localDay(payment.payment_date))
    setMethod(payment.payment_method)
    setNotes(payment.notes ?? '')
    setError('')
    setEditing(true)
  }
  const value = normalise(amount)
  const valid = AMOUNT.test(value) && Number(value) > 0 && Boolean(day)

  if (payment.status === 'completed') {
    return (
      <div className="mt-3">
        {reversing ? (
          <div className="grid max-w-md gap-2">
            <p className="text-sm text-[var(--workspace-muted)]">{t('salary.reverseHint')}</p>
            <div className="grid gap-1">
              <label htmlFor={`${fid}-reason`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('salary.reverseReason')}</label>
              <input id={`${fid}-reason`} type="text" maxLength={1000} value={reason} onChange={(e) => setReason(e.target.value)} className="ui-input" />
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="danger" disabled={busy || !reason.trim()}
                onClick={() => void run(() => api.post(`${url}/reverse`, { reason: reason.trim() }))}>
                {t('salary.reverseConfirm')}
              </Button>
              <Button type="button" variant="secondary" disabled={busy} onClick={() => { setReversing(false); setError('') }}>{t('common.cancel')}</Button>
            </div>
          </div>
        ) : (
          <Button type="button" variant="secondary" onClick={() => { setReason(''); setError(''); setReversing(true) }}>
            {t('salary.reversePayment')}
          </Button>
        )}
        {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
      </div>
    )
  }

  if (editing) {
    return (
      <div className="mt-3 grid max-w-md gap-2">
        <div className="grid gap-1">
          <label htmlFor={`${fid}-amount`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('salary.amount')}</label>
          <input id={`${fid}-amount`} type="text" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className="ui-input w-40" />
        </div>
        <div className="grid gap-1">
          <label htmlFor={`${fid}-date`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('salary.paymentDate')}</label>
          <input id={`${fid}-date`} type="date" value={day} onChange={(e) => setDay(e.target.value)} className="ui-input w-48" />
        </div>
        <div className="grid gap-1">
          <label htmlFor={`${fid}-method`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('salary.paymentMethod')}</label>
          <select id={`${fid}-method`} value={method} onChange={(e) => setMethod(e.target.value as Method)} className="ui-input w-48">
            <option value="cash">{t('finance.payment_cash')}</option>
            <option value="card">{t('finance.payment_card')}</option>
            <option value="transfer">{t('salary.transfer')}</option>
            <option value="other">{t('finance.payment_other')}</option>
          </select>
        </div>
        <div className="grid gap-1">
          <label htmlFor={`${fid}-notes`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('salary.notes')}</label>
          <input id={`${fid}-notes`} type="text" value={notes} onChange={(e) => setNotes(e.target.value)} className="ui-input" />
        </div>
        <div className="flex gap-2">
          <Button type="button" disabled={busy || !valid} onClick={() => void run(() => api.put(url, {
            amount: value, payment_date: dayNoon(day), payment_method: method, notes: notes.trim() || null,
          }))}>
            {t('common.save')}
          </Button>
          <Button type="button" variant="secondary" disabled={busy} onClick={() => { setEditing(false); setError('') }}>{t('common.cancel')}</Button>
        </div>
        {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
      </div>
    )
  }

  return (
    <div className="mt-3">
      <div className="flex flex-wrap gap-2">
        <Button type="button" disabled={busy} onClick={() => void run(() => api.put(url, { status: 'completed' }))}>
          {t('salary.markPaid')}
        </Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={startEdit}>{t('common.edit')}</Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={() => {
          if (window.confirm(t('salary.deletePaymentConfirm'))) void run(() => api.delete(url))
        }}>
          {t('common.delete')}
        </Button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
