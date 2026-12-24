import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'

type PromoCode = Schema<'PromoCodeOut'>

const KEY = ['loyalty', 'promo-codes']

// I6a: the salon's promo codes. A code is a discount at payment under the loyalty cap; owner-level, the api checks it too.
/** `readOnly` (W57): a role that only views campaigns sees the codes without making or switching them */
export default function PromoCodesCard({ readOnly = false }: { readOnly?: boolean }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const codes = useQuery<PromoCode[]>({
    queryKey: KEY,
    queryFn: async () => (await api.get<PromoCode[]>('/loyalty/promo-codes')).data,
  })
  const [code, setCode] = useState('')
  const [kind, setKind] = useState<'percent' | 'amount'>('percent')
  const [value, setValue] = useState('')
  const [endsOn, setEndsOn] = useState('')
  const [maxUses, setMaxUses] = useState('')
  const [oncePerClient, setOncePerClient] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const ready = /^[A-Za-z0-9_-]{3,32}$/.test(code.trim()) && Number(value) > 0 && (kind === 'amount' || Number(value) <= 100)

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
      await queryClient.invalidateQueries({ queryKey: KEY })
      return true
    } catch (err) {
      setError(apiErrorMessage(err, t('promoCodes.failed')))
      return false
    } finally {
      setBusy(false)
    }
  }

  const add = async () => {
    const body: Record<string, unknown> = { code: code.trim(), [kind]: value.trim() }
    if (endsOn) body.ends_on = endsOn
    if (maxUses) body.max_uses = Number(maxUses)
    body.once_per_client = oncePerClient
    if (await run(() => api.post('/loyalty/promo-codes', body))) {
      setCode('')
      setValue('')
      setEndsOn('')
      setMaxUses('')
    }
  }

  const discount = (item: PromoCode) => (item.percent != null
    ? `${Number(item.percent)} %` : `${item.amount} ${item.currency ?? ''}`.trim())

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('promoCodes.title')}</h2>
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('promoCodes.hint')}</p>

      {codes.data && codes.data.length === 0 && (
        <p className="mt-4 text-sm text-[var(--workspace-muted)]">{t('promoCodes.empty')}</p>
      )}
      {codes.data && codes.data.length > 0 && (
        <ul className="mt-4 divide-y divide-[var(--workspace-line)]">
          {codes.data.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div className="min-w-0">
                <span className="font-mono font-medium text-[var(--workspace-ink)]">{item.code}</span>
                <span className="ml-2 text-sm text-[var(--workspace-muted)]">{discount(item)}</span>
                <span className="ml-2 text-sm text-[var(--workspace-muted)]">
                  {t('promoCodes.uses')}: {item.uses}{item.max_uses != null ? ` / ${item.max_uses}` : ''}
                  {item.ends_on ? ` · ${t('promoCodes.until')} ${item.ends_on}` : ''}
                </span>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={item.is_active} disabled={busy || readOnly}
                  aria-label={`${item.code}: ${t('promoCodes.active')}`}
                  onChange={() => void run(() => api.patch(`/loyalty/promo-codes/${item.id}`, { is_active: !item.is_active }))} />
                {t('promoCodes.active')}
              </label>
            </li>
          ))}
        </ul>
      )}

      {!readOnly && (
        <>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="promo-code" className="text-sm font-medium text-[var(--workspace-ink)]">{t('promoCodes.code')}</label>
          <Input id="promo-code" maxLength={32} autoComplete="off" value={code}
            onChange={(e) => setCode(e.target.value.replace(/\s/g, ''))} />
        </div>
        <div>
          <label htmlFor="promo-kind" className="text-sm font-medium text-[var(--workspace-ink)]">{t('promoCodes.kind')}</label>
          <select id="promo-kind" className="ui-input" value={kind} onChange={(e) => setKind(e.target.value as 'percent' | 'amount')}>
            <option value="percent">{t('promoCodes.kindPercent')}</option>
            <option value="amount">{t('promoCodes.kindAmount')}</option>
          </select>
        </div>
        <div>
          <label htmlFor="promo-value" className="text-sm font-medium text-[var(--workspace-ink)]">{t('promoCodes.value')}</label>
          <Input id="promo-value" type="number" min={0.01} max={kind === 'percent' ? 100 : undefined} step="0.01" value={value}
            onChange={(e) => setValue(e.target.value)} />
        </div>
        <div>
          <label htmlFor="promo-ends" className="text-sm font-medium text-[var(--workspace-ink)]">{t('promoCodes.endsOn')}</label>
          <Input id="promo-ends" type="date" value={endsOn} onChange={(e) => setEndsOn(e.target.value)} />
        </div>
        <div>
          <label htmlFor="promo-max" className="text-sm font-medium text-[var(--workspace-ink)]">{t('promoCodes.maxUses')}</label>
          <Input id="promo-max" type="number" min={1} value={maxUses} onChange={(e) => setMaxUses(e.target.value)} />
        </div>
        <label className="flex items-center gap-2 self-end text-sm">
          <input type="checkbox" checked={oncePerClient} onChange={(e) => setOncePerClient(e.target.checked)} />
          {t('promoCodes.oncePerClient')}
        </label>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
      <div className="mt-3">
        <Button disabled={!ready || busy} onClick={() => void add()}>{t('promoCodes.add')}</Button>
      </div>
        </>
      )}
    </Card>
  )
}
