import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage, apiErrorStatus } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useWorkspaceAccessContext } from '../../hooks/useWorkspaceAccess'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import { CLIENT_FIELDS_KEY } from '../business/clientFields'

type Field = Schema<'ClientFieldOut'>
type FieldValue = Schema<'ClientFieldValueOut'>
type Value = string | number | boolean | string[] | null

const empty = (value: Value | undefined) =>
  value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)

// what an <input> shows; the api keeps ISO date-times with seconds, datetime-local wants minutes
function inputValue(field: Field, value: Value | undefined): string {
  if (empty(value)) return ''
  if (field.kind === 'datetime') return String(value).slice(0, 16)
  return String(value)
}

// The salon's own fields in the client card (D1.2). Values are this salon's; a cleared value is sent as null.
export default function ClientFields({ clientId }: { clientId: number }) {
  return <ClientFieldsEditor key={clientId} clientId={clientId} />
}

function ClientFieldsEditor({ clientId }: { clientId: number }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const access = useWorkspaceAccessContext()
  const canEdit = access == null || access.crm_mode === 'full'
  const valuesKey = ['client-field-values', clientId]
  const fields = useQuery<Field[]>({
    queryKey: CLIENT_FIELDS_KEY,
    queryFn: async () => (await api.get<Field[]>('/businesses/me/client-fields')).data,
  })
  const values = useQuery<FieldValue[]>({
    queryKey: valuesKey,
    queryFn: async () => (await api.get<FieldValue[]>(`/clients/${clientId}/fields`)).data,
  })
  const [draft, setDraft] = useState<Record<number, Value>>({})
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const stored: Record<number, Value> = Object.fromEntries(
    (values.data ?? []).map((item) => [item.field_id, item.value as Value]))
  const current = (id: number): Value | undefined => (id in draft ? draft[id] : stored[id])
  const change = (id: number, value: Value) => {
    setSaved(false)
    setDraft((before) => ({ ...before, [id]: value }))
  }

  const save = useMutation({
    mutationFn: async () => {
      const payload: Record<string, Value> = {}
      for (const [id, value] of Object.entries(draft)) {
        const before = stored[Number(id)]
        if (JSON.stringify(empty(value) ? null : value) === JSON.stringify(empty(before) ? null : before)) continue
        payload[id] = empty(value) ? null : value
      }
      return (await api.put<FieldValue[]>(`/clients/${clientId}/fields`, { values: payload })).data
    },
    onSuccess: (data) => {
      queryClient.setQueryData(valuesKey, data)
      setDraft({})
      setError('')
      setSaved(true)
    },
    onError: (err) => {
      setError(apiErrorStatus(err) === 403
        ? t('clientWorkspace.forbidden')
        : apiErrorMessage(err, t('clientFields.error')))
    },
  })

  const shown = (fields.data ?? []).filter((field) => field.in_card)
  if (!fields.data || !values.data || shown.length === 0) return null

  return (
    <div className="space-y-3">
      <h2 className="text-base font-semibold text-[var(--workspace-ink)]">{t('clientFields.title')}</h2>
      {shown.map((field) => {
        const id = `client-field-${field.id}`
        const value = current(field.id)
        const title = field.required ? `${field.label} *` : field.label
        if (field.kind === 'checkbox') {
          return (
            <label key={field.id} className="flex items-center gap-2 text-sm text-[var(--workspace-ink)]">
              <input type="checkbox" disabled={!canEdit} checked={value === true}
                onChange={(e) => change(field.id, e.target.checked)} />
              {title}
            </label>
          )
        }
        if (field.kind === 'multiselect') {
          const picked = Array.isArray(value) ? value : []
          return (
            <fieldset key={field.id}>
              <legend className="text-sm font-medium text-[var(--workspace-ink)]">{title}</legend>
              <div className="mt-1 flex flex-wrap gap-3">
                {(field.options ?? []).map((option) => (
                  <label key={option} className="flex items-center gap-1 text-sm">
                    <input type="checkbox" disabled={!canEdit} checked={picked.includes(option)}
                      onChange={(e) => change(field.id, e.target.checked
                        ? [...picked, option] : picked.filter((item) => item !== option))} />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          )
        }
        return (
          <div key={field.id}>
            <label htmlFor={id} className="text-sm font-medium text-[var(--workspace-ink)]">{title}</label>
            {field.kind === 'select' ? (
              <Select id={id} disabled={!canEdit} value={inputValue(field, value)}
                onChange={(e) => change(field.id, e.target.value || null)}>
                <option value="">—</option>
                {(field.options ?? []).map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            ) : (
              <Input
                id={id}
                disabled={!canEdit}
                type={field.kind === 'number' ? 'number' : field.kind === 'date' ? 'date'
                  : field.kind === 'datetime' ? 'datetime-local' : 'text'}
                maxLength={field.kind === 'text' ? 1000 : undefined}
                value={inputValue(field, value)}
                onChange={(e) => {
                  const text = e.target.value
                  change(field.id, field.kind === 'number' ? (text === '' ? null : Number(text)) : text)
                }}
              />
            )}
          </div>
        )
      })}
      {canEdit && (
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled={save.isPending || Object.keys(draft).length === 0} onClick={() => save.mutate()}>
            {t('clientFields.save')}
          </Button>
          {saved && <span role="status" className="text-sm text-[var(--tint-green-ink)]">{t('clientFields.saved')}</span>}
        </div>
      )}
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
