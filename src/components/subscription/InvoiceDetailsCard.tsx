import { useEffect, useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { BusinessOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'

const FIELDS = ['billing_name', 'billing_address', 'ico', 'dic'] as const
type Field = (typeof FIELDS)[number]

// How the salon appears as the buyer on the platform's invoices. Empty = the salon name and address;
// issued invoices keep what they were issued with.
export default function InvoiceDetailsCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const business = useQuery<BusinessOut>({
    queryKey: ['business', 'me'],
    queryFn: async () => (await api.get<BusinessOut>('/businesses/me')).data,
  })
  const [form, setForm] = useState<Record<Field, string>>({ billing_name: '', billing_address: '', ico: '', dic: '' })
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const data = business.data
    if (!data) return
    setForm({ billing_name: data.billing_name ?? '', billing_address: data.billing_address ?? '',
      ico: data.ico ?? '', dic: data.dic ?? '' })
  }, [business.data])

  if (!business.data) return null
  const salonId = business.data.id

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setSaved(false)
    setError('')
    try {
      const body = Object.fromEntries(FIELDS.map((key) => [key, form[key].trim() || null]))
      await api.put(`/businesses/${salonId}`, body)
      await queryClient.invalidateQueries({ queryKey: ['business', 'me'] })
      setSaved(true)
    } catch (err) {
      setError(apiErrorMessage(err, t('subscription.invoiceDetails.failed')))
    } finally {
      setBusy(false)
    }
  }

  const field = (key: Field, label: string, maxLength: number) => (
    <div className="grid gap-1">
      <label htmlFor={`invoice-${key}`} className="text-sm font-medium text-[var(--workspace-ink)]">{label}</label>
      <Input id={`invoice-${key}`} value={form[key]} maxLength={maxLength}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </div>
  )

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">
        {t('subscription.invoiceDetails.title')}
      </h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">{t('subscription.invoiceDetails.hint')}</p>
      <form onSubmit={save} className="grid max-w-xl gap-3">
        {field('billing_name', t('subscription.invoiceDetails.name'), 255)}
        <div className="grid gap-1">
          <label htmlFor="invoice-billing_address" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('subscription.invoiceDetails.address')}
          </label>
          <textarea id="invoice-billing_address" className="ui-input" rows={3} maxLength={5000}
            value={form.billing_address} onChange={(e) => setForm({ ...form, billing_address: e.target.value })} />
        </div>
        {field('ico', t('subscription.invoiceDetails.ico'), 20)}
        {field('dic', t('subscription.invoiceDetails.dic'), 20)}
        <div>
          <Button type="submit" disabled={busy}>{t('subscription.invoiceDetails.save')}</Button>
        </div>
      </form>
      {saved && <p role="status" className="mt-3 text-sm text-[var(--tint-green-ink)]">{t('subscription.invoiceDetails.saved')}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
