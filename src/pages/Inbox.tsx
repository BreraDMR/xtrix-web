import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import type { ClientPage, Schema } from '../api/types'
import QueryError from '../components/QueryError'
import { useTranslation } from '../hooks/useTranslation'
import Button from '../ui/Button'
import StatusBadge from '../ui/StatusBadge'

type Conversation = Schema<'InboxConversationOut'>
type Message = Schema<'InboxMessageOut'>

const LIST_KEY = ['inbox-conversations']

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
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const open = async (id: number) => {
    setOpenId(id)
    setError('')
    setText('')
    // the server marks it read when the messages are fetched
    await queryClient.invalidateQueries({ queryKey: LIST_KEY })
  }

  const send = async (event: FormEvent) => {
    event.preventDefault()
    if (openId === null || !text.trim()) return
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Message>(`/inbox/conversations/${openId}/messages`, { text: text.trim() })
      if (data.status !== 'sent') setError(`${t('inbox.notSent')} ${data.error ?? data.status}`)
      setText('')
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['inbox-messages', openId] }),
        queryClient.invalidateQueries({ queryKey: LIST_KEY }),
      ])
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.sendFailed')))
    } finally {
      setBusy(false)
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
              <h2 className="mb-3 text-[15px] font-semibold text-[var(--workspace-ink)]">{current.client_name ?? current.title}</h2>
              {current.client_id === null && (
                <AttachClient conversationId={current.id} onDone={() => queryClient.invalidateQueries({ queryKey: LIST_KEY })} />
              )}
              <div className="flex-1 space-y-2 overflow-y-auto">
                {(messages.data ?? []).map((message) => (
                  <div key={message.id} className={message.direction === 'out' ? 'flex justify-end' : 'flex'}>
                    <div className={`max-w-[80%] rounded-2xl px-3 py-2 ${message.direction === 'out'
                      ? 'bg-[var(--workspace-accent-soft)]' : 'border border-[var(--workspace-line)]'}`}>
                      <p className="whitespace-pre-wrap text-sm text-[var(--workspace-ink)]">{message.text}</p>
                      <span className="mt-1 block text-[11px] text-[var(--workspace-subtle)]">
                        {time(message.created_at)}
                        {message.direction === 'out' && message.status !== 'sent' && ` · ${t('inbox.notSentShort')}`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={send} className="mt-4 grid gap-2">
                <label htmlFor="inbox-answer" className="text-sm font-medium text-[var(--workspace-ink)]">{t('inbox.answer')}</label>
                <textarea id="inbox-answer" value={text} rows={3} maxLength={4096} className="ui-input resize-y"
                  onChange={(event) => setText(event.target.value)} />
                <div>
                  <Button type="submit" disabled={busy || !text.trim()}>{t('inbox.send')}</Button>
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
