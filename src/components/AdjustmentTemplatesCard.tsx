import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import { useTranslation } from '../hooks/useTranslation'
import { CURRENCIES } from '../utils/currency'
import type { AdjustmentTemplateIn, AdjustmentTemplateOut } from '../api/types'
import type { TranslationKey } from '../i18n/translations'

const KEY = ['payroll-adjustment-templates']
const TYPES: AdjustmentTemplateIn['type'][] = ['bonus', 'penalty', 'overtime', 'allowance', 'deduction']
const EMPTY = { name: '', type: 'bonus' as AdjustmentTemplateIn['type'], amount: '', currency: '' }

// F3b: bonus and deduction templates the adjustment form offers. The sum is positive; penalty and deduction take it off.
export default function AdjustmentTemplatesCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { data: templates = [] } = useQuery<AdjustmentTemplateOut[]>({
    queryKey: KEY, retry: false, queryFn: async () => (await api.get<AdjustmentTemplateOut[]>('/payroll/adjustment-templates')).data,
  })
  const [form, setForm] = useState<{ id?: number; name: string; type: AdjustmentTemplateIn['type']; amount: string; currency: string } | null>(null)
  const save = useMutation({
    mutationFn: async () => {
      if (!form) return
      const body: AdjustmentTemplateIn = { name: form.name.trim(), type: form.type, amount: Number(form.amount), currency: form.currency || null }
      if (form.id) await api.put(`/payroll/adjustment-templates/${form.id}`, body)
      else await api.post('/payroll/adjustment-templates', body)
    },
    onSuccess: () => { setForm(null); queryClient.invalidateQueries({ queryKey: KEY }) },
  })
  const archive = useMutation({
    mutationFn: async (id: number) => { await api.delete(`/payroll/adjustment-templates/${id}`) },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  })
  const typeLabel = (type: string) => t(`salary.${type}` as TranslationKey)

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold">{t('payroll.templates')}</h2>
        <Button variant="secondary" onClick={() => setForm({ ...EMPTY })}>{t('payroll.add_template')}</Button>
      </div>
      {templates.length ? (
        <ul className="divide-y divide-[var(--workspace-line)]">
          {templates.map((tpl) => (
            <li key={tpl.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span><strong>{tpl.name}</strong> · {typeLabel(tpl.type)} · {tpl.amount.toFixed(2)} {tpl.currency ?? ''}</span>
              <span className="flex gap-2">
                <Button variant="secondary" onClick={() => setForm({ id: tpl.id, name: tpl.name, type: tpl.type as AdjustmentTemplateIn['type'],
                  amount: String(tpl.amount), currency: tpl.currency ?? '' })}>{t('common.edit')}</Button>
                <Button variant="secondary" disabled={archive.isPending}
                        onClick={() => confirm(t('payroll.archive_confirm')) && archive.mutate(tpl.id)}>{t('payroll.archive')}</Button>
              </span>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-[var(--workspace-muted)]">{t('payroll.no_templates')}</p>}
      {form && (
        <form className="mt-4 grid gap-3 border-t border-[var(--workspace-line)] pt-4 sm:grid-cols-4" onSubmit={(e) => { e.preventDefault(); save.mutate() }}>
          <Input aria-label={t('payroll.name')} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Select aria-label={t('salary.adjustmentType')} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as AdjustmentTemplateIn['type'] })}>
            {TYPES.map((type) => <option key={type} value={type}>{typeLabel(type)}</option>)}
          </Select>
          <Input aria-label={t('salary.amount')} type="number" min={0} step="0.01" required value={form.amount}
                 onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          <Select aria-label={t('payroll.currency')} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
            <option value="">{t('payroll.template_currency_calc')}</option>
            {CURRENCIES.map((code) => <option key={code} value={code}>{code}</option>)}
          </Select>
          <div className="flex gap-2 sm:col-span-4">
            <Button type="submit" disabled={save.isPending}>{t('common.save')}</Button>
            <Button variant="secondary" type="button" onClick={() => setForm(null)}>{t('common.cancel')}</Button>
          </div>
        </form>
      )}
      {(save.error ?? archive.error) && (
        <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(save.error ?? archive.error, t('payroll.save_error'))}</p>
      )}
    </Card>
  )
}
