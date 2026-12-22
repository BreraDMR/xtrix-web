import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'

type Role = Schema<'SalonRoleOut'>
type Roles = Schema<'SalonRolesOut'>
const LEVELS = ['none', 'view', 'edit'] as const
const ROLES_KEY = ['businesses-me-roles']

interface Draft {
  id: number | null
  name: string
  sections: Record<string, string>
  hide_contacts: boolean
  hide_amounts: boolean
}

// Roles of the salon (I1): ready roles to look at, the salon's own to make and change. A staff member gets a
// role in their card; without one the old checkboxes decide.
export default function RolesCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const roles = useQuery<Roles>({
    queryKey: ROLES_KEY,
    queryFn: async () => (await api.get<Roles>('/businesses/me/roles')).data,
  })
  const [draft, setDraft] = useState<Draft | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!roles.data) return null
  const sections = roles.data.sections
  const sectionName = (section: string) => t(`roles.section.${section}` as TranslationKey)
  const roleName = (role: Role) => (role.builtin ? t(`roles.ready.${role.ref}` as TranslationKey) : role.name)

  const start = (role?: Role) => {
    setError('')
    setDraft(role
      ? { id: role.id ?? null, name: role.name, sections: { ...role.sections }, hide_contacts: role.hide_contacts ?? false,
          hide_amounts: role.hide_amounts ?? false }
      : { id: null, name: '', sections: Object.fromEntries(sections.map((s) => [s, 'none'])), hide_contacts: false,
          hide_amounts: false })
  }

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
      await queryClient.invalidateQueries({ queryKey: ROLES_KEY })
      return true
    } catch (err) {
      setError(apiErrorMessage(err, t('roles.saveFailed')))
      return false
    } finally {
      setBusy(false)
    }
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!draft || !draft.name.trim()) return
    const body = { name: draft.name.trim(), sections: draft.sections, hide_contacts: draft.hide_contacts,
      hide_amounts: draft.hide_amounts }
    const ok = await run(() => (draft.id
      ? api.put(`/businesses/me/roles/${draft.id}`, body)
      : api.post('/businesses/me/roles', body)))
    if (ok) setDraft(null)
  }

  const remove = (role: Role) => {
    if (!window.confirm(t('roles.confirmRemove').replace('{name}', role.name))) return
    void run(() => api.delete(`/businesses/me/roles/${role.id}`))
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('roles.title')}</h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">{t('roles.hint')}</p>
      <ul className="grid gap-2">
        {roles.data.roles.map((role) => (
          <li key={role.ref} className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="break-words font-medium text-[var(--workspace-ink)]">{roleName(role)}</span>
              <span className="block text-xs text-[var(--workspace-muted)]">
                {[
                  sections.filter((s) => role.sections[s] && role.sections[s] !== 'none')
                    .map((s) => `${sectionName(s)}: ${t(`roles.level.${role.sections[s]}` as TranslationKey)}`).join(' · ')
                    || t('roles.nothing'),
                  ...(role.hide_contacts ? [t('roles.contactsHidden')] : []),
                  ...(role.hide_amounts ? [t('roles.amountsHidden')] : []),
                ].join(' · ')}
              </span>
            </div>
            {!role.builtin && (
              <div className="flex gap-2">
                <Button variant="secondary" disabled={busy} onClick={() => start(role)}>{t('roles.edit')}</Button>
                <Button variant="secondary" disabled={busy} onClick={() => remove(role)}>{t('roles.remove')}</Button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {draft ? (
        <form onSubmit={save} className="mt-4 grid gap-3">
          <div className="max-w-md">
            <label htmlFor="role-name" className="mb-1 block text-sm font-medium">{t('roles.name')}</label>
            <Input id="role-name" value={draft.name} maxLength={60}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {sections.map((section) => (
              <div key={section} className="flex items-center justify-between gap-2">
                <label htmlFor={`role-section-${section}`} className="text-sm">{sectionName(section)}</label>
                <select id={`role-section-${section}`} value={draft.sections[section] ?? 'none'}
                  onChange={(e) => setDraft({ ...draft, sections: { ...draft.sections, [section]: e.target.value } })}
                  className="rounded-md border px-2 py-1 text-sm">
                  {LEVELS.map((level) => <option key={level} value={level}>{t(`roles.level.${level}` as TranslationKey)}</option>)}
                </select>
              </div>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.hide_contacts}
              onChange={(e) => setDraft({ ...draft, hide_contacts: e.target.checked })} />
            {t('roles.hideContacts')}
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.hide_amounts}
              onChange={(e) => setDraft({ ...draft, hide_amounts: e.target.checked })} />
            {t('roles.hideAmounts')}
          </label>
          <div className="flex gap-2">
            <Button type="submit" disabled={busy || !draft.name.trim()}>{t('roles.save')}</Button>
            <Button variant="secondary" disabled={busy} onClick={() => setDraft(null)}>{t('common.cancel')}</Button>
          </div>
        </form>
      ) : (
        <div className="mt-4"><Button variant="secondary" onClick={() => start()}>{t('roles.new')}</Button></div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
