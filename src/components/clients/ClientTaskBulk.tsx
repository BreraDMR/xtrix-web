import { useId, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import { dueToIso, useAssignees } from '../tasks/assignees'

// The "task" action of the list (rest of D4): one task per ticked client, or per client the filters find.
export default function ClientTaskBulk({ clientIds, filters, total = 0, onDone }: {
  clientIds: number[]; filters?: Record<string, unknown>; total?: number; onDone?: () => void
}) {
  const { t } = useTranslation()
  const id = useId()
  const queryClient = useQueryClient()
  const { runsSalon, assignees } = useAssignees()
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState('')
  const [due, setDue] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const cleaned = title.trim()
  const assigneeId = runsSalon ? Number(assignee) : assignees[0]?.id

  const byFilters = clientIds.length === 0 && !!filters && Object.keys(filters).length > 0 && total > 0
  if (clientIds.length === 0 && !byFilters) {
    return message ? <p role="status" className="px-4 py-2 text-sm text-[var(--workspace-muted)] sm:px-5">{message}</p> : null
  }

  const create = async () => {
    if (!cleaned || !assigneeId) return
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const target = clientIds.length > 0 ? { client_ids: clientIds } : { filters }
      const { data } = await api.post<Schema<'StaffTasksCreatedOut'>>('/tasks/for-clients',
        { ...target, title: cleaned, assignee_id: assigneeId, due_at: dueToIso(due) })
      setMessage(t('tasks.bulkDone').replace('{count}', String(data.created)))
      setTitle('')
      setDue('')
      await queryClient.invalidateQueries({ queryKey: ['tasks'] })
      onDone?.()
    } catch (err) {
      setError(apiErrorMessage(err, t('tasks.saveFailed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div role="group" aria-label={t('tasks.bulkCreate')}
      className="flex flex-wrap items-end gap-2 border-b border-[var(--workspace-line)] px-4 py-3 sm:px-5">
      <div className="min-w-0 flex-1 sm:max-w-xs">
        <label htmlFor={`${id}-title`} className="mb-1.5 block text-xs font-medium">{t('tasks.bulkTitle')}</label>
        <Input id={`${id}-title`} value={title} maxLength={200} onChange={event => setTitle(event.target.value)} />
      </div>
      {runsSalon && (
        <div className="min-w-0">
          <label htmlFor={`${id}-assignee`} className="mb-1.5 block text-xs font-medium">{t('tasks.assignee')}</label>
          <Select id={`${id}-assignee`} value={assignee} onChange={event => setAssignee(event.target.value)}>
            <option value="">{t('tasks.chooseAssignee')}</option>
            {assignees.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}
          </Select>
        </div>
      )}
      <div className="min-w-0">
        <label htmlFor={`${id}-due`} className="mb-1.5 block text-xs font-medium">{t('tasks.due')}</label>
        <Input id={`${id}-due`} type="datetime-local" value={due} onChange={event => setDue(event.target.value)} />
      </div>
      <Button variant="secondary" disabled={busy || !cleaned || !assigneeId} onClick={() => void create()}>
        {t('tasks.bulkCreate')}
      </Button>
      {message && <p role="status" className="w-full text-sm text-[var(--workspace-muted)]">{message}</p>}
      {error && <p role="alert" className="w-full text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
