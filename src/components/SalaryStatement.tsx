import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import { useTranslation } from '../hooks/useTranslation'
import Button from '../ui/Button'
import type { SalaryDiscrepancies, SalaryLineOut } from '../api/types'
import type { TranslationKey } from '../i18n/translations'

export interface StatementSalary {
  id: number
  employee_id: number
  period_start: string
  period_end: string
  currency?: string | null
  status?: 'draft' | 'accrued'
  accrued_at?: string | null
}

// The statement of one calculation (F2-F4): its lines, draft / accrued, discrepancies and recount for a manager,
// and the PDF. The master sees the same for their own calculations, without the manager's buttons.
export default function SalaryStatement({ salary, manager, onChanged }: {
  salary: StatementSalary; manager: boolean; onChanged?: () => void
}) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const base = `/employees/${salary.employee_id}/salary/${salary.id}`
  const [pdfFailed, setPdfFailed] = useState(false)
  const { data: lines = [] } = useQuery<SalaryLineOut[]>({
    queryKey: ['salary-lines', salary.id, salary.status],
    queryFn: async () => (await api.get<SalaryLineOut[]>(`${base}/lines`)).data,
    retry: false,
  })
  const changed = () => {
    queryClient.invalidateQueries({ queryKey: ['salary-lines', salary.id] })
    onChanged?.()
  }
  const accrue = useMutation({ mutationFn: async () => { await api.post(`${base}/accrue`) }, onSuccess: changed })
  const check = useMutation({
    mutationFn: async () => (await api.get<SalaryDiscrepancies>(`${base}/discrepancies`)).data,
  })
  const recount = useMutation({
    mutationFn: async () => {
      await api.post(`/employees/${salary.employee_id}/salary/calculate`, {
        period_start: salary.period_start, period_end: salary.period_end, currency: salary.currency ?? undefined,
        recount_accrued: true,
      })
    },
    onSuccess: () => { check.reset(); changed() },
  })
  const download = async () => {
    setPdfFailed(false)
    try {
      const { data } = await api.get(`${base}/pdf`, { responseType: 'blob' })
      const url = URL.createObjectURL(data as Blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `salary-${salary.period_start.slice(0, 10)}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch {
      setPdfFailed(true)
    }
  }
  const accrued = salary.status === 'accrued'
  const error = accrue.error ?? check.error ?? recount.error
  const found = check.data

  return (
    <section aria-label={t('statement.title')} className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${accrued
          ? 'bg-[var(--tint-green)] text-[var(--tint-green-ink)]' : 'bg-[var(--tint-amber)] text-[var(--tint-amber-ink)]'}`}>
          {accrued ? `${t('statement.accrued')}${salary.accrued_at ? ` ${new Date(salary.accrued_at).toLocaleDateString()}` : ''}`
            : t('statement.draft')}
        </span>
        {manager && !accrued && (
          <Button variant="secondary" disabled={accrue.isPending}
                  onClick={() => confirm(t('statement.accrue_confirm')) && accrue.mutate()}>{t('statement.accrue')}</Button>
        )}
        {manager && accrued && (
          <Button variant="secondary" disabled={check.isPending} onClick={() => check.mutate()}>{t('statement.check')}</Button>
        )}
        <Button variant="secondary" onClick={download}>{t('statement.pdf')}</Button>
      </div>
      {found && (
        <div role="status" className={`rounded-md border p-3 text-sm ${found.changed
          ? 'border-[var(--tint-red-ink)] text-[var(--tint-red-ink)]' : 'border-[var(--workspace-line)]'}`}>
          {found.changed ? (
            <>
              <p>{t('statement.changed')}: {found.accrued_total.toFixed(2)} → {found.total_now.toFixed(2)}</p>
              <ul className="mt-1 list-disc pl-5">
                {(found.visits ?? []).map((v) => (
                  <li key={v.visit_id}>#{v.visit_id}: {t(`statement.change_${v.change}` as TranslationKey)} ({v.accrued.toFixed(2)} → {v.now.toFixed(2)})</li>
                ))}
              </ul>
              <Button className="mt-2" disabled={recount.isPending}
                      onClick={() => confirm(t('statement.recount_confirm')) && recount.mutate()}>{t('statement.recount')}</Button>
            </>
          ) : <p>{t('statement.no_changes')}</p>}
        </div>
      )}
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(error, t('statement.error'))}</p>}
      {pdfFailed && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{t('statement.pdf_error')}</p>}
      {lines.length ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[var(--workspace-muted)]">
                <th className="py-1 pr-2">{t('statement.date')}</th>
                <th className="py-1 pr-2">{t('statement.service')}</th>
                <th className="py-1 pr-2 text-right">{t('statement.price')}</th>
                <th className="py-1 pr-2 text-right">{t('statement.base')}</th>
                <th className="py-1 pr-2 text-right">{t('statement.rate')}</th>
                <th className="py-1 text-right">{t('statement.amount')}</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line) => (
                <tr key={line.id} className="border-t border-[var(--workspace-line)]">
                  <td className="py-1 pr-2 whitespace-nowrap">{new Date(line.visit_date).toLocaleDateString()}</td>
                  <td className="py-1 pr-2">
                    {line.service_name}
                    {(line.marks ?? []).map((mark) => (
                      <span key={mark} className="ml-1 text-xs text-[var(--tint-amber-ink)]">{t(`statement.mark_${mark}` as TranslationKey)}</span>
                    ))}
                  </td>
                  <td className="py-1 pr-2 text-right tabular-nums">{line.price.toFixed(2)}</td>
                  <td className="py-1 pr-2 text-right tabular-nums">{line.base.toFixed(2)}</td>
                  <td className="py-1 pr-2 text-right tabular-nums">
                    {line.kind === 'percent' ? `${line.value} %` : `${line.value.toFixed(2)} ${t('payroll.per_service')}`}
                  </td>
                  <td className="py-1 text-right tabular-nums">{line.amount.toFixed(2)} {line.currency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="text-sm text-[var(--workspace-muted)]">{t('statement.no_lines')}</p>}
    </section>
  )
}
