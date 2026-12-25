import { useEffect, useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { BusinessOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'

// R21: the salon's own IBAN for QR bank payments from guests (SPD); empty = no QR.
export default function BankQrCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const business = useQuery<BusinessOut>({
    queryKey: ['business', 'me'],
    queryFn: async () => (await api.get<BusinessOut>('/businesses/me')).data,
  })
  const [iban, setIban] = useState('')
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (business.data) setIban(business.data.payment_iban ?? '')
  }, [business.data])

  if (!business.data) return null
  const salonId = business.data.id

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setSaved(false)
    setError('')
    try {
      // the server checks the digits and keeps it without spaces
      await api.put(`/businesses/${salonId}`, { payment_iban: iban.trim() || null })
      await queryClient.invalidateQueries({ queryKey: ['business', 'me'] })
      setSaved(true)
    } catch (err) {
      setError(apiErrorMessage(err, t('bankQr.failed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('bankQr.title')}</h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">{t('bankQr.hint')}</p>
      <form onSubmit={save} className="flex max-w-xl flex-wrap items-end gap-3">
        <div className="grid min-w-[16rem] flex-1 gap-1">
          <label htmlFor="bank-qr-iban" className="text-sm font-medium text-[var(--workspace-ink)]">{t('bankQr.iban')}</label>
          <Input id="bank-qr-iban" value={iban} maxLength={50} autoComplete="off" spellCheck={false}
            placeholder="CZ00 0000 0000 0000 0000 0000" onChange={(e) => setIban(e.target.value)} />
        </div>
        <Button type="submit" disabled={busy}>{t('bankQr.save')}</Button>
      </form>
      <p className="mt-2 text-xs text-[var(--workspace-subtle)]">{t('bankQr.currencyNote')}</p>
      {saved && <p role="status" className="mt-3 text-sm text-[var(--tint-green-ink)]">{t('bankQr.saved')}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
