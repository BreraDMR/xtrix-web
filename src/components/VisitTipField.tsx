import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import { useTranslation } from '../hooks/useTranslation'
import { usePayrollSettings } from '../hooks/usePayrollSettings'
import type { VisitTipOut } from '../api/types'

// The visit's tip (F1.1): "tip yes / no" with an amount in the visit's currency. Shown only when the salon has
// tips on and the user may see the visit's money (the tip route answers 403 otherwise). Saved on its own.
export default function VisitTipField({ visitId }: { visitId: number }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { data: settings } = usePayrollSettings()
  const enabled = !!settings?.tips_enabled
  const key = ['visit-tip', visitId]
  const { data: tip } = useQuery<VisitTipOut | null>({
    queryKey: key,
    queryFn: async () => {
      try {
        return (await api.get<VisitTipOut>(`/visits/${visitId}/tip`)).data
      } catch {
        return null
      }
    },
    enabled,
    retry: false,
  })
  const [given, setGiven] = useState(false)
  const [value, setValue] = useState('')
  useEffect(() => {
    if (!tip) return
    setGiven(tip.amount != null)
    setValue(tip.amount != null ? String(tip.amount) : '')
  }, [tip])
  const save = useMutation({
    mutationFn: async (amount: number | null) =>
      (await api.put<VisitTipOut>(`/visits/${visitId}/tip`, { amount })).data,
    onSuccess: (data) => queryClient.setQueryData(key, data),
  })

  if (!enabled || !tip) return null
  const amount = Number(value)
  const valid = !given || (value.trim() !== '' && Number.isFinite(amount) && amount >= 0)
  const next = given ? amount : null
  const changed = next !== (tip.amount ?? null)

  return (
    <fieldset className="rounded-[var(--radius-control)] border border-[var(--workspace-line)] p-3">
      <legend className="px-1 text-sm font-medium text-[var(--workspace-ink)]">{t('visits.tip')}</legend>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={given} onChange={(e) => setGiven(e.target.checked)} />
          {t('visits.tip_given')}
        </label>
        {given && (
          <input
            type="number" min={0} step="0.01" aria-label={t('visits.tip_amount')} value={value}
            aria-invalid={!valid} onChange={(e) => setValue(e.target.value)} className="ui-input w-32"
          />
        )}
        {tip.currency && given && <span className="text-sm text-[var(--workspace-muted)]">{tip.currency}</span>}
        <button type="button" className="text-sm font-medium text-[var(--workspace-accent)] disabled:opacity-50"
                disabled={!valid || !changed || save.isPending} onClick={() => save.mutate(next)}>
          {t('visits.tip_save')}
        </button>
      </div>
      {save.isSuccess && !changed && (
        <p className="mt-2 text-xs text-[var(--tint-green-ink)]">{t('visits.tip_saved')}</p>
      )}
      {save.isError && <p className="mt-2 text-xs text-[var(--tint-red-ink)]">{apiErrorMessage(save.error, t('visits.tip_error'))}</p>}
    </fieldset>
  )
}
