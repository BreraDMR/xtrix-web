import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../api/client'
import { useAuthStore } from '../store/authStore'
import { apiErrorMessage } from '../api/errors'
import type { ClientPage, Schema } from '../api/types'
import QueryError from '../components/QueryError'
import { useTranslation } from '../hooks/useTranslation'
import Button from '../ui/Button'
import StatusBadge from '../ui/StatusBadge'

type Conversation = Schema<'InboxConversationOut'>
type Message = Schema<'InboxMessageOut'>
type AiSettings = Schema<'AiSettingsOut'>
type AiMode = Schema<'AiSettingsIn'>['mode']

const LIST_KEY = ['inbox-conversations']
const AI_KEY = ['inbox-ai-settings']

function time(iso: string) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })
}

// What clients write to the salon's own Telegram bot, and answers that leave through the same bot.
export default function Inbox() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const list = useQuery<Conversation[]>({
    queryKey: LIST_KEY,
    queryFn: async () => (await api.get<Conversation[]>('/inbox/conversations')).data,
    refetchInterval: 30_000,
  })
  const [openId, setOpenId] = useState<number | null>(null)
  const messages = useQuery<Message[]>({
    queryKey: ['inbox-messages', openId],
    queryFn: async () => (await api.get<Message[]>(`/inbox/conversations/${openId}/messages`)).data,
    enabled: openId !== null,
    refetchInterval: 15_000,
  })
  // Owner-level settings: staff without access get an error and simply see no AI controls.
  const ai = useQuery<AiSettings>({
    queryKey: AI_KEY,
    queryFn: async () => (await api.get<AiSettings>('/inbox/ai-settings')).data,
    retry: false,
  })
  const aiOn = ai.data?.enabled === true
  // staff see the mode (to send suggestions), only the owner changes it
  const user = useAuthStore((state) => state.user)
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const [text, setText] = useState('')
  // the AI suggestion being edited in the answer field: sending it sends the suggestion, not a new message
  const [editing, setEditing] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const open = async (id: number) => {
    setOpenId(id)
    setError('')
    setText('')
    setEditing(null)
    // the server marks it read when the messages are fetched
    await queryClient.invalidateQueries({ queryKey: LIST_KEY })
  }

  const refresh = (id: number) => Promise.all([
    queryClient.invalidateQueries({ queryKey: ['inbox-messages', id] }),
    queryClient.invalidateQueries({ queryKey: LIST_KEY }),
  ])

  const deliver = async (id: number, request: () => Promise<{ data: Message }>) => {
    setBusy(true)
    setError('')
    try {
      const { data } = await request()
      if (data.status !== 'sent') setError(`${t('inbox.notSent')} ${data.error ?? data.status}`)
      setText('')
      setEditing(null)
      await refresh(id)
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.sendFailed')))
    } finally {
      setBusy(false)
    }
  }

  const send = async (event: FormEvent) => {
    event.preventDefault()
    if (openId === null || !text.trim()) return
    const id = openId
    const body = { text: text.trim() }
    await deliver(id, () => (editing === null
      ? api.post<Message>(`/inbox/conversations/${id}/messages`, body)
      : api.post<Message>(`/inbox/conversations/${id}/messages/${editing}/send`, body)))
  }

  const sendSuggestion = (id: number, messageId: number) =>
    deliver(id, () => api.post<Message>(`/inbox/conversations/${id}/messages/${messageId}/send`, {}))

  const editSuggestion = (message: Message) => {
    setEditing(message.id)
    setText(message.text)
  }

  const setPaused = async (id: number, paused: boolean) => {
    setError('')
    try {
      await api.post(`/inbox/conversations/${id}/ai`, { paused })
      await queryClient.invalidateQueries({ queryKey: LIST_KEY })
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.aiPauseFailed')))
    }
  }

  if (list.isError) return <QueryError retry={() => list.refetch()} />
  const current = list.data?.find((item) => item.id === openId)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">{t('inbox.title')}</h1>
        <p className="page-subtitle">{t('inbox.subtitle')}</p>
      </div>
      {aiOn && ai.data && !isStaff && <AiModeCard mode={ai.data.mode} />}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,320px)_1fr]">
        <section className="ui-card p-2">
          {list.data && list.data.length === 0 && (
            <p className="p-4 text-sm text-[var(--workspace-muted)]">{t('inbox.empty')}</p>
          )}
          <ul className="grid gap-1">
            {(list.data ?? []).map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => open(item.id)}
                  className={`w-full rounded-lg p-3 text-left hover:bg-[var(--workspace-accent-soft)] ${item.id === openId ? 'bg-[var(--workspace-accent-soft)]' : ''}`}>
                  <span className="flex items-center gap-2">
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--workspace-ink)]">
                      {item.client_name ?? item.title}
                    </span>
                    {item.client_id === null && <StatusBadge tone="info">{t('inbox.lead')}</StatusBadge>}
                    {item.unread > 0 && <StatusBadge tone="accent">{item.unread}</StatusBadge>}
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-[var(--workspace-muted)]">{item.last_text}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="ui-card flex min-h-[320px] flex-col p-4 sm:p-5">
          {current ? (
            <>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <h2 className="min-w-0 flex-1 text-[15px] font-semibold text-[var(--workspace-ink)]">{current.client_name ?? current.title}</h2>
                {aiOn && (current.ai_paused
                  ? <Button variant="secondary" onClick={() => setPaused(current.id, false)}>{t('inbox.aiGiveBack')}</Button>
                  : <Button variant="secondary" onClick={() => setPaused(current.id, true)}>{t('inbox.aiTakeOver')}</Button>)}
              </div>
              {aiOn && current.ai_paused && (
                <p className="mb-3 text-[13px] text-[var(--workspace-muted)]">{t('inbox.aiPaused')}</p>
              )}
              {current.client_id === null && (
                <AttachClient conversationId={current.id} onDone={() => queryClient.invalidateQueries({ queryKey: LIST_KEY })} />
              )}
              <div className="flex-1 space-y-2 overflow-y-auto">
                {(messages.data ?? []).map((message) => {
                  const suggested = message.direction === 'out' && message.status === 'suggested'
                  return (
                    <div key={message.id} className={message.direction === 'out' ? 'flex justify-end' : 'flex'}>
                      <div className={`max-w-[80%] rounded-2xl px-3 py-2 ${suggested
                        ? 'border border-dashed border-[var(--workspace-line)]'
                        : message.direction === 'out' ? 'bg-[var(--workspace-accent-soft)]' : 'border border-[var(--workspace-line)]'}`}>
                        {suggested && <StatusBadge tone="info">{t('inbox.aiSuggestion')}</StatusBadge>}
                        <p className="whitespace-pre-wrap text-sm text-[var(--workspace-ink)]">{message.text}</p>
                        <span className="mt-1 block text-[11px] text-[var(--workspace-subtle)]">
                          {time(message.created_at)}
                          {message.direction === 'out' && !suggested && message.status !== 'sent' && ` · ${t('inbox.notSentShort')}`}
                        </span>
                        {suggested && (
                          <span className="mt-2 flex flex-wrap gap-2">
                            <Button disabled={busy} onClick={() => sendSuggestion(current.id, message.id)}>{t('inbox.aiSend')}</Button>
                            <Button variant="secondary" disabled={busy} onClick={() => editSuggestion(message)}>{t('inbox.aiEdit')}</Button>
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
              <form onSubmit={send} className="mt-4 grid gap-2">
                <label htmlFor="inbox-answer" className="text-sm font-medium text-[var(--workspace-ink)]">{t('inbox.answer')}</label>
                <textarea id="inbox-answer" value={text} rows={3} maxLength={4096} className="ui-input resize-y"
                  onChange={(event) => setText(event.target.value)} />
                <div className="flex flex-wrap gap-2">
                  <Button type="submit" disabled={busy || !text.trim()}>{t('inbox.send')}</Button>
                  {editing !== null && (
                    <Button variant="quiet" onClick={() => { setEditing(null); setText('') }}>{t('inbox.aiEditCancel')}</Button>
                  )}
                </div>
                {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
              </form>
            </>
          ) : (
            <p className="m-auto text-sm text-[var(--workspace-muted)]">{t('inbox.pick')}</p>
          )}
        </section>
      </div>
    </div>
  )
}


// A new contact becomes one of the salon's clients: the chat gets linked, visit messages reach it.
function AttachClient({ conversationId, onDone }: { conversationId: number; onDone: () => unknown }) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const found = useQuery<ClientPage>({
    queryKey: ['inbox-client-search', name],
    queryFn: async () => (await api.get<ClientPage>('/clients/', { params: { name, per_page: 10 } })).data,
    enabled: name.trim().length >= 2,
  })

  const attach = async (clientId: number) => {
    setError('')
    try {
      await api.post(`/inbox/conversations/${conversationId}/client`, { client_id: clientId })
      setName('')
      await onDone()
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.attachFailed')))
    }
  }

  return (
    <div className="mb-3 grid gap-1 rounded-lg border border-[var(--workspace-line)] p-3">
      <label htmlFor="inbox-client" className="text-sm font-medium text-[var(--workspace-ink)]">{t('inbox.findClient')}</label>
      <input id="inbox-client" value={name} className="ui-input" autoComplete="off"
        onChange={(event) => setName(event.target.value)} />
      <div className="flex flex-wrap gap-2">
        {(found.data?.items ?? []).map((item) => (
          <Button key={item.id} variant="secondary" onClick={() => attach(item.id)}>{item.full_name}</Button>
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}


// Whether the AI administrator only suggests answers for the staff to send or answers clients by itself.
function AiModeCard({ mode }: { mode: string }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const change = async (next: AiMode) => {
    setSaving(true)
    setError('')
    try {
      const { data } = await api.put<AiSettings>('/inbox/ai-settings', { mode: next })
      queryClient.setQueryData(AI_KEY, data)
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.aiModeFailed')))
    } finally {
      setSaving(false)
    }
  }

  const options: { value: AiMode; label: string; hint: string }[] = [
    { value: 'suggest', label: t('inbox.aiModeSuggest'), hint: t('inbox.aiModeSuggestHint') },
    { value: 'auto', label: t('inbox.aiModeAuto'), hint: t('inbox.aiModeAutoHint') },
  ]
  return (
    <fieldset className="ui-card grid gap-2 p-4 sm:p-5">
      <legend className="sr-only">{t('inbox.aiTitle')}</legend>
      <p className="text-[15px] font-semibold text-[var(--workspace-ink)]" aria-hidden="true">{t('inbox.aiTitle')}</p>
      {options.map((option) => (
        <label key={option.value} className="flex items-start gap-2 text-sm text-[var(--workspace-ink)]">
          <input type="radio" name="inbox-ai-mode" value={option.value} className="mt-1" disabled={saving}
            checked={mode === option.value} onChange={() => change(option.value)} />
          <span>
            <span className="font-medium">{option.label}</span>
            <span className="block text-[13px] text-[var(--workspace-muted)]">{option.hint}</span>
          </span>
        </label>
      ))}
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </fieldset>
  )
}
