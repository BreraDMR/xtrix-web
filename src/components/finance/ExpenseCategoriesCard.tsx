import { useId, useState, type ReactNode } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import { useLabels } from '../../i18n/labels'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

type Category = Schema<'ExpenseCategoryOut'>
type Kind = 'fixed' | 'variable'
type Draft = { id: number | null; name: string; type: Kind; color: string }

const PALETTE = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#64748B']
// the same key the finance page lists categories under, so a new one shows in the filter and the form
const ACTIVE_KEY = ['expense-categories']
const HIDDEN_KEY = ['expense-categories', 'hidden']

// W86: the salon's own expense categories next to the system ones. System categories can't be changed (the api
// refuses). Instead of deleting, a category is hidden: deleting would quietly take it off every past expense
// (the foreign key is SET NULL), hiding only keeps it out of the lists for new expenses.
export default function ExpenseCategoriesCard() {
  const { t } = useTranslation()
  const labels = useLabels()
  const fid = useId()
  const queryClient = useQueryClient()
  const active = useQuery<Category[]>({
    queryKey: ACTIVE_KEY,
    queryFn: async () => (await api.get<Category[]>('/expenses/categories')).data,
  })
  const hidden = useQuery<Category[]>({
    queryKey: HIDDEN_KEY,
    queryFn: async () => (await api.get<Category[]>('/expenses/categories', { params: { is_active: false } })).data,
  })
  const [draft, setDraft] = useState<Draft | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const own = (active.data ?? []).filter((c) => !c.is_system)
  const system = (active.data ?? []).filter((c) => c.is_system)
  const off = (hidden.data ?? []).filter((c) => !c.is_system)

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
      setDraft(null)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ACTIVE_KEY }),
        queryClient.invalidateQueries({ queryKey: HIDDEN_KEY }),
      ])
    } catch (err) {
      setError(apiErrorMessage(err, t('expenseCategories.failed')))
    } finally {
      setBusy(false)
    }
  }

  const save = () => {
    if (!draft) return
    const body = { name: draft.name.trim(), type: draft.type, color: draft.color }
    void run(() => (draft.id == null ? api.post('/expenses/categories', body) : api.put(`/expenses/categories/${draft.id}`, body)))
  }
  const toggle = (category: Category, isActive: boolean) =>
    void run(() => api.put(`/expenses/categories/${category.id}`, { is_active: isActive }))

  const dot = (color?: string | null) => (
    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: color || 'var(--chart-1)' }} aria-hidden="true" />
  )
  const row = (category: Category, actions: ReactNode) => {
    const name = labels.expenseCategory(category)
    return (
      <li key={category.id} aria-label={name} className="flex flex-wrap items-center justify-between gap-2 py-2">
        <span className="flex min-w-0 items-center gap-2 text-sm text-[var(--workspace-ink)]">
          {dot(category.color)}
          <span className="[overflow-wrap:anywhere]">{name}</span>
          <span className="text-xs text-[var(--workspace-muted)]">
            {category.type === 'fixed' ? t('expenseCategories.fixed') : t('expenseCategories.variable')}
          </span>
        </span>
        {actions}
      </li>
    )
  }

  const form = draft && (
    <div className="mt-3 grid max-w-md gap-3 rounded-[var(--radius-control)] border border-[var(--workspace-line)] p-3">
      <div className="grid gap-1">
        <label htmlFor={`${fid}-name`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('expenseCategories.name')}</label>
        <input id={`${fid}-name`} type="text" maxLength={100} value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="ui-input" />
      </div>
      <div className="grid gap-1">
        <label htmlFor={`${fid}-type`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('expenseCategories.type')}</label>
        <select id={`${fid}-type`} value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as Kind })} className="ui-input w-56">
          <option value="variable">{t('expenseCategories.variable')}</option>
          <option value="fixed">{t('expenseCategories.fixed')}</option>
        </select>
      </div>
      <fieldset className="grid gap-1">
        <legend className="text-sm font-medium text-[var(--workspace-ink)]">{t('expenseCategories.color')}</legend>
        <div className="flex flex-wrap gap-2">
          {PALETTE.map((color) => (
            <button key={color} type="button" aria-label={color} aria-pressed={draft.color === color}
              onClick={() => setDraft({ ...draft, color })}
              className={`h-7 w-7 rounded-full border-2 ${draft.color === color ? 'border-[var(--workspace-ink)]' : 'border-transparent'}`}
              style={{ backgroundColor: color }} />
          ))}
        </div>
      </fieldset>
      <div className="flex gap-2">
        <Button type="button" disabled={busy || !draft.name.trim()} onClick={save}>{t('common.save')}</Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={() => { setDraft(null); setError('') }}>{t('common.cancel')}</Button>
      </div>
    </div>
  )

  return (
    <Card className="min-w-0 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--workspace-ink)]">{t('expenseCategories.title')}</h2>
        {!draft && (
          <Button type="button" variant="secondary" disabled={busy}
            onClick={() => { setError(''); setDraft({ id: null, name: '', type: 'variable', color: PALETTE[(own.length + off.length) % PALETTE.length] }) }}>
            {t('expenseCategories.add')}
          </Button>
        )}
      </div>
      {draft?.id == null && form}
      <ul className="mt-3 divide-y divide-[var(--workspace-line)]">
        {own.map((category) => row(category, draft?.id === category.id ? null : (
          <span className="flex gap-2">
            <Button type="button" variant="secondary" disabled={busy} onClick={() => {
              setError('')
              setDraft({ id: category.id, name: category.name, type: category.type === 'fixed' ? 'fixed' : 'variable', color: category.color || PALETTE[0] })
            }}>{t('common.edit')}</Button>
            <Button type="button" variant="secondary" disabled={busy} onClick={() => toggle(category, false)}>{t('expenseCategories.hide')}</Button>
          </span>
        )))}
      </ul>
      {draft?.id != null && form}
      {off.length > 0 && (
        <>
          <h3 className="mt-4 text-sm font-medium text-[var(--workspace-muted)]">{t('expenseCategories.hidden')}</h3>
          <ul className="divide-y divide-[var(--workspace-line)]">
            {off.map((category) => row(category, (
              <Button type="button" variant="secondary" disabled={busy} onClick={() => toggle(category, true)}>{t('expenseCategories.show')}</Button>
            )))}
          </ul>
        </>
      )}
      {system.length > 0 && (
        <>
          <h3 className="mt-4 text-sm font-medium text-[var(--workspace-muted)]">{t('expenseCategories.system')}</h3>
          <ul className="divide-y divide-[var(--workspace-line)]">{system.map((category) => row(category, null))}</ul>
        </>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
