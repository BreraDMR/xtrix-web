import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LuTrash2 } from 'react-icons/lu'

import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import type { Schema } from '../api/types'
import QueryError from '../components/QueryError'
import LoadingSpinner from '../components/LoadingSpinner'
import { dueToIso, useAssignees } from '../components/tasks/assignees'
import { useTranslation } from '../hooks/useTranslation'
import { useAuthStore } from '../store/authStore'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Tabs from '../ui/Tabs'

type Task = Schema<'StaffTaskOut'>
type Scope = 'mine' | 'all'

/** Tasks for the salon's people (R7): mine for everyone, all of the salon for those who run it. */
export default function Tasks() {
  const { t, locale } = useTranslation()
  const id = useId()
  const user = useAuthStore(state => state.user)
  const queryClient = useQueryClient()
  const { runsSalon, assignees } = useAssignees()
  const [scope, setScope] = useState<Scope>('mine')
  const [showDone, setShowDone] = useState(false)
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState('')
  const [due, setDue] = useState('')
  const [error, setError] = useState('')

  const tasks = useQuery({
    queryKey: ['tasks', scope, showDone],
    queryFn: async () => (await api.get<Schema<'PaginatedResponse_StaffTaskOut_'>>('/tasks/', {
      params: { scope, per_page: 100, ...(showDone ? {} : { status: 'open' }) },
    })).data.items,
  })
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
  const fail = (err: unknown) => setError(apiErrorMessage(err, t('tasks.saveFailed')))

  const assigneeId = runsSalon ? Number(assignee || user?.id) : user?.id
  const create = useMutation({
    mutationFn: async () => (await api.post<Task>('/tasks/', {
      title: title.trim(), assignee_id: assigneeId, due_at: dueToIso(due),
    })).data,
    onSuccess: () => { setTitle(''); setDue(''); setError(''); void refresh() },
    onError: fail,
  })
  const toggle = useMutation({
    mutationFn: async (task: Task) => (await api.patch<Task>(`/tasks/${task.id}`,
      { status: task.status === 'open' ? 'done' : 'open' })).data,
    onSuccess: () => { setError(''); void refresh() },
    onError: fail,
  })
  const remove = useMutation({
    mutationFn: async (task: Task) => { await api.delete(`/tasks/${task.id}`) },
    onSuccess: () => { setError(''); void refresh() },
    onError: fail,
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (title.trim() && assigneeId) create.mutate()
  }
  const when = (iso: string) => new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
  const now = Date.now()

  return (
    <div className="space-y-5">
      <div className="page-toolbar">
        <div className="min-w-0">
          <h1 className="page-title">{t('tasks.title')}</h1>
          <p className="page-subtitle">{t('tasks.subtitle')}</p>
        </div>
      </div>

      <Card className="p-4 sm:px-5">
        <form onSubmit={submit} className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1 sm:min-w-64">
            <label htmlFor={`${id}-title`} className="mb-1.5 block text-xs font-medium">{t('tasks.task')}</label>
            <Input id={`${id}-title`} value={title} maxLength={200} onChange={event => setTitle(event.target.value)} />
          </div>
          {runsSalon && (
            <div className="min-w-0">
              <label htmlFor={`${id}-assignee`} className="mb-1.5 block text-xs font-medium">{t('tasks.assignee')}</label>
              <Select id={`${id}-assignee`} value={assignee || String(user?.id ?? '')} onChange={event => setAssignee(event.target.value)}>
                {assignees.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}
              </Select>
            </div>
          )}
          <div className="min-w-0">
            <label htmlFor={`${id}-due`} className="mb-1.5 block text-xs font-medium">{t('tasks.due')}</label>
            <Input id={`${id}-due`} type="datetime-local" value={due} onChange={event => setDue(event.target.value)} />
          </div>
          <Button type="submit" disabled={create.isPending || !title.trim()}>{t('tasks.add')}</Button>
        </form>
        {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
      </Card>

      <Card className="p-4 sm:px-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          {runsSalon
            ? <Tabs tabs={[{ id: 'mine', label: t('tasks.mine') }, { id: 'all', label: t('tasks.all') }] as const}
                value={scope} onChange={setScope} label={t('tasks.title')} />
            : <h2 className="text-[17px] font-semibold">{t('tasks.mine')}</h2>}
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={showDone} onChange={event => setShowDone(event.target.checked)} />
            {t('tasks.showDone')}
          </label>
        </div>
        {tasks.isError ? <QueryError retry={() => void tasks.refetch()} />
          : tasks.isLoading ? <LoadingSpinner />
          : !tasks.data?.length ? <p className="text-sm text-[var(--workspace-muted)]">{t('tasks.empty')}</p>
          : (
            <ul className="divide-y divide-[var(--workspace-line)]">
              {tasks.data.map(task => {
                const late = task.status === 'open' && !!task.due_at && new Date(task.due_at).getTime() < now
                return (
                  <li key={task.id} className="flex items-start gap-3 py-3">
                    <input type="checkbox" className="mt-1" aria-label={`${t('tasks.done')}: ${task.title}`}
                      checked={task.status === 'done'} disabled={toggle.isPending} onChange={() => toggle.mutate(task)} />
                    <div className="min-w-0 flex-1">
                      <p className={`[overflow-wrap:anywhere] ${task.status === 'done' ? 'text-[var(--workspace-muted)] line-through' : 'font-medium'}`}>{task.title}</p>
                      <p className="flex flex-wrap gap-x-3 text-xs text-[var(--workspace-muted)]">
                        {task.client_id && <Link to={`/app/clients/${task.client_id}`} className="underline">{task.client_name ?? `#${task.client_id}`}</Link>}
                        {scope === 'all' && <span>{task.assignee_name ?? t('tasks.unassigned')}</span>}
                        {task.due_at && <span className={late ? 'text-[var(--tint-red-ink)]' : ''}>
                          {late ? t('tasks.overdue') : t('tasks.dueShort')} {when(task.due_at)}
                        </span>}
                      </p>
                    </div>
                    <Button variant="quiet" aria-label={`${t('tasks.delete')}: ${task.title}`} disabled={remove.isPending}
                      onClick={() => { if (window.confirm(t('tasks.deleteConfirm'))) remove.mutate(task) }}><LuTrash2 /></Button>
                  </li>
                )
              })}
            </ul>
          )}
      </Card>
    </div>
  )
}
