import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage, apiErrorStatus } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useWorkspaceAccessContext } from '../../hooks/useWorkspaceAccess'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import { CLIENT_FIELDS_KEY, FILE_KIND } from '../business/clientFields'
import ClientFileField from './ClientFileField'
import FieldInput from './FieldInput'
import { emptyValue as empty, type FieldValue as Value } from './fieldValue'
import { useFeatureOn } from '../../hooks/useFeatures'

type Field = Schema<'ClientFieldOut'>
type FieldValue = Schema<'ClientFieldValueOut'>
// the client card shows the card fields, the visit window the ones marked for the visit
type Where = 'card' | 'visit'

// The salon's own fields of a client (D1.2, D1.4). Values are this salon's; a cleared value is sent as null.
// A file field (W94) is uploaded and removed on its own, never through the values form.
type Props = { clientId: number; where?: Where; className?: string }

export default function ClientFields({ clientId, where = 'card', className = '' }: Props) {
  const on = useFeatureOn('client_fields')
  return on ? <ClientFieldsEditor key={clientId} clientId={clientId} where={where} className={className} /> : null
}

function ClientFieldsEditor({ clientId, where, className }: Required<Props>) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const access = useWorkspaceAccessContext()
  const canEdit = access == null || access.crm_mode === 'full'
  const valuesKey = ['client-field-values', clientId]
  const fields = useQuery<Field[]>({
    queryKey: CLIENT_FIELDS_KEY,
    queryFn: async () => (await api.get<Field[]>('/businesses/me/client-fields')).data,
  })
  const shown = (fields.data ?? []).filter((field) => (where === 'visit' ? field.in_visit : field.in_card))
  // no field to show here, no need for the values (the visit window opens on every visit)
  const values = useQuery<FieldValue[]>({
    queryKey: valuesKey,
    queryFn: async () => (await api.get<FieldValue[]>(`/clients/${clientId}/fields`)).data,
    enabled: shown.length > 0,
  })
  const [draft, setDraft] = useState<Record<number, Value>>({})
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const raw: Record<number, unknown> = Object.fromEntries((values.data ?? []).map((item) => [item.field_id, item.value]))
  const stored = raw as Record<number, Value>
  const fileChanged = (fieldId: number, value: FieldValue | null) => {
    queryClient.setQueryData<FieldValue[]>(valuesKey, (before = []) => {
      const rest = before.filter((item) => item.field_id !== fieldId)
      return value ? [...rest, value] : rest
    })
  }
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

  if (!fields.data || !values.data || shown.length === 0) return null

  return (
    <div className={`space-y-3 ${className}`.trim()}>
      <h2 className="text-base font-semibold text-[var(--workspace-ink)]">{t('clientFields.title')}</h2>
      {shown.map((field) => (field.kind === FILE_KIND ? (
        <ClientFileField key={field.id} clientId={clientId} field={field} value={raw[field.id]} canEdit={canEdit}
          onChange={fileChanged} />
      ) : (
        <FieldInput key={field.id} field={field} idPrefix={where === 'card' ? 'client-field' : 'visit-field'} disabled={!canEdit}
          value={current(field.id)} onChange={(value) => change(field.id, value)} />
      )))}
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
