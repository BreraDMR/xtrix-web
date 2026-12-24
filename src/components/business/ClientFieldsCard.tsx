import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import { CLIENT_FIELDS_KEY, FIELD_KINDS, FILE_KIND, LIST_KINDS } from './clientFields'

type Field = Schema<'ClientFieldOut'>
type ClientFieldUpdate = Schema<'ClientFieldUpdate'>
type Kind = Field['kind']
type Role = Schema<'SalonRoleOut'>


// The salon's own fields in the client card (D1). Owner-level, like message templates; the api checks it too.
export default function ClientFieldsCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const fields = useQuery<Field[]>({
    queryKey: CLIENT_FIELDS_KEY,
    queryFn: async () => (await api.get<Field[]>('/businesses/me/client-fields')).data,
  })
  // D1.4: the roles a field can be limited to; the same list the roles card reads
  const roles = useQuery<Schema<'SalonRolesOut'>>({
    queryKey: ['businesses-me-roles'],
    queryFn: async () => (await api.get<Schema<'SalonRolesOut'>>('/businesses/me/roles')).data,
  })
  const roleList: Role[] = roles.data?.roles ?? []
  const roleName = (role: Role) => role.builtin ? t(`roles.ready.${role.ref}` as TranslationKey) : role.name
  const seenBy = (refs?: string[] | null) => {
    const names = roleList.filter((role) => refs?.includes(role.ref)).map(roleName)
    return t('business.clientFields.visibleTo').replace('{roles}', names.length ? names.join(', ') : t('business.clientFields.everyone'))
  }
  const [newRoles, setNewRoles] = useState<string[]>([])
  const [label, setLabel] = useState('')
  const [kind, setKind] = useState<Kind>('text')
  const [choices, setChoices] = useState('')
  const [required, setRequired] = useState(false)
  const [inBooking, setInBooking] = useState(false)
  const [inVisit, setInVisit] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const isList = LIST_KINDS.includes(kind)
  const isFile = kind === FILE_KIND
  const options = choices.split('\n').map((line) => line.trim()).filter(Boolean)
  const ready = label.trim().length > 0 && (!isList || options.length > 0)

  const refresh = () => queryClient.invalidateQueries({ queryKey: CLIENT_FIELDS_KEY })

  const add = async () => {
    setBusy(true)
    setError('')
    try {
      await api.post('/businesses/me/client-fields', {
        label: label.trim(), kind, ...(isList ? { options } : {}), required, in_booking: inBooking && !isFile, in_visit: inVisit,
        ...(newRoles.length ? { visible_roles: newRoles } : {}),
      })
      setNewRoles([])
      setLabel('')
      setChoices('')
      setRequired(false)
      setInBooking(false)
      setInVisit(false)
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('business.clientFields.failed')))
    } finally {
      setBusy(false)
    }
  }

  const flag = async (field: Field, change: Pick<ClientFieldUpdate, 'in_booking' | 'in_visit' | 'visible_roles'>) => {
    setBusy(true)
    setError('')
    try {
      await api.put(`/businesses/me/client-fields/${field.id}`, change)
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('business.clientFields.failed')))
    } finally {
      setBusy(false)
    }
  }

  const toggled = (refs: string[] | null | undefined, ref: string, on: boolean) =>
    on ? [...(refs ?? []).filter((item) => item !== ref), ref] : (refs ?? []).filter((item) => item !== ref)

  const remove = async (field: Field) => {
    if (!window.confirm(t('business.clientFields.confirmRemove').replace('{label}', field.label))) return
    setBusy(true)
    setError('')
    try {
      await api.delete(`/businesses/me/client-fields/${field.id}`)
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('business.clientFields.failed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">
        {t('business.clientFields.title')}
      </h2>
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('business.clientFields.hint')}</p>

      {fields.data && fields.data.length === 0 && (
        <p className="mt-4 text-sm text-[var(--workspace-muted)]">{t('business.clientFields.empty')}</p>
      )}
      {fields.data && fields.data.length > 0 && (
        <ul className="mt-4 divide-y divide-[var(--workspace-line)]">
          {fields.data.map((field) => (
            <li key={field.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div className="min-w-0">
                <span className="font-medium text-[var(--workspace-ink)]">{field.label}</span>
                <span className="text-sm text-[var(--workspace-muted)]">
                  {` · ${t(`business.clientFields.kind.${field.kind}` as TranslationKey)}`}
                  {field.options?.length ? `: ${field.options.join(', ')}` : ''}
                  {field.required ? ` · ${t('business.clientFields.requiredBadge')}` : ''}
                </span>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--workspace-muted)]">
                  <label className="flex items-center gap-1">
                    <input type="checkbox" disabled={busy || field.kind === FILE_KIND} checked={field.in_booking}
                      aria-label={t('business.clientFields.inBookingOf').replace('{label}', field.label)}
                      onChange={(e) => flag(field, { in_booking: e.target.checked })} />
                    {t('business.clientFields.inBooking')}
                  </label>
                  <label className="flex items-center gap-1">
                    <input type="checkbox" disabled={busy} checked={field.in_visit}
                      aria-label={t('business.clientFields.inVisitOf').replace('{label}', field.label)}
                      onChange={(e) => flag(field, { in_visit: e.target.checked })} />
                    {t('business.clientFields.inVisit')}
                  </label>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--workspace-muted)]">
                  <span>{seenBy(field.visible_roles)}</span>
                  {roleList.map((role) => (
                    <label key={role.ref} className="flex items-center gap-1">
                      <input type="checkbox" disabled={busy} checked={!!field.visible_roles?.includes(role.ref)}
                        aria-label={t('business.clientFields.roleSees').replace('{role}', roleName(role)).replace('{label}', field.label)}
                        onChange={(e) => flag(field, { visible_roles: toggled(field.visible_roles, role.ref, e.target.checked) })} />
                      {roleName(role)}
                    </label>
                  ))}
                </div>
              </div>
              <Button
                variant="secondary"
                disabled={busy}
                aria-label={t('business.clientFields.remove').replace('{label}', field.label)}
                onClick={() => remove(field)}
              >
                {t('common.delete')}
              </Button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="client-field-label" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('business.clientFields.name')}
          </label>
          <Input id="client-field-label" maxLength={80} value={label} onChange={(e) => setLabel(e.target.value)} />
        </div>
        <div>
          <label htmlFor="client-field-kind" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('business.clientFields.type')}
          </label>
          <Select id="client-field-kind" value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            {FIELD_KINDS.map((value) => (
              <option key={value} value={value}>{t(`business.clientFields.kind.${value}` as TranslationKey)}</option>
            ))}
          </Select>
        </div>
        {isList && (
          <div className="sm:col-span-2">
            <label htmlFor="client-field-choices" className="text-sm font-medium text-[var(--workspace-ink)]">
              {t('business.clientFields.choices')}
            </label>
            <textarea id="client-field-choices" rows={3} className="ui-input w-full" value={choices}
              onChange={(e) => setChoices(e.target.value)} />
          </div>
        )}
        <label className="flex items-center gap-2 text-sm text-[var(--workspace-ink)]">
          <input type="checkbox" checked={required} onChange={(e) => setRequired(e.target.checked)} />
          {t('business.clientFields.required')}
        </label>
        <label className="flex items-center gap-2 text-sm text-[var(--workspace-ink)]">
          <input type="checkbox" disabled={isFile} checked={inBooking && !isFile}
            onChange={(e) => setInBooking(e.target.checked)} />
          {t('business.clientFields.inBooking')}
        </label>
        {isFile && (
          <p className="text-sm text-[var(--workspace-muted)] sm:col-span-2">{t('business.clientFields.fileNoBooking')}</p>
        )}
        <label className="flex items-center gap-2 text-sm text-[var(--workspace-ink)]">
          <input type="checkbox" checked={inVisit} onChange={(e) => setInVisit(e.target.checked)} />
          {t('business.clientFields.inVisit')}
        </label>
      </div>
      {roleList.length > 0 && (
        <fieldset className="mt-3" aria-label={t('business.clientFields.newFieldRoles')}>
          <legend className="text-sm font-medium text-[var(--workspace-ink)]">{t('business.clientFields.newFieldRoles')}</legend>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--workspace-ink)]">
            {roleList.map((role) => (
              <label key={role.ref} className="flex items-center gap-1">
                <input type="checkbox" checked={newRoles.includes(role.ref)}
                  onChange={(e) => setNewRoles(toggled(newRoles, role.ref, e.target.checked))} />
                {roleName(role)}
              </label>
            ))}
          </div>
          <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('business.clientFields.rolesHint')}</p>
        </fieldset>
      )}
      <div className="mt-3">
        <Button disabled={busy || !ready} onClick={add}>{t('business.clientFields.add')}</Button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
