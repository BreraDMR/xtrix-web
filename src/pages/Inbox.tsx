import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../api/client'
import { useAuthStore } from '../store/authStore'
import { apiErrorMessage } from '../api/errors'
import type { ClientPage, Schema } from '../api/types'
import QueryError from '../components/QueryError'
import { useTranslation } from '../hooks/useTranslation'
import type { TranslationKey } from '../i18n/translations'
import Button from '../ui/Button'
import StatusBadge from '../ui/StatusBadge'

type Conversation = Schema<'InboxConversationOut'>
type Message = Schema<'InboxMessageOut'>
type AiSettings = Schema<'AiSettingsOut'>
type AiMode = Schema<'AiSettingsIn'>['mode']
type TranslationSettings = Schema<'TranslationSettingsOut'>
type Preview = Schema<'TranslationPreviewOut'>

const LIST_KEY = ['inbox-conversations']
const AI_KEY = ['inbox-ai-settings']
const TRANSLATION_KEY = ['inbox-translation-settings']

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
  // R14: translated chats - the salon's switch and the language this person writes in
  const translationSettings = useQuery<TranslationSettings>({
    queryKey: TRANSLATION_KEY,
    queryFn: async () => (await api.get<TranslationSettings>('/inbox/translation-settings')).data,
    retry: false,
  })
  const myLanguage = translationSettings.data?.enabled ? translationSettings.data.language ?? null : null
  const [preview, setPreview] = useState<Preview | null>(null)
  const [shownOriginal, setShownOriginal] = useState<Set<number>>(new Set())
  // a message is sent to the models once per page visit, even when they fail
  const asked = useRef<Set<string>>(new Set())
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
    setPreview(null)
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
      if (data.error === 'instagram_window_closed') setError(t('inbox.instagramWindowClosed'))
      else if (data.error === 'tg_business_window_closed') setError(t('inbox.tgBusinessWindowClosed'))
      else if (data.status !== 'sent') setError(`${t('inbox.notSent')} ${data.error ?? data.status}`)
      setText('')
      setEditing(null)
      setPreview(null)
      await refresh(id)
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.sendFailed')))
    } finally {
      setBusy(false)
    }
  }

  const current = list.data?.find((item) => item.id === openId)
  const clientLanguage = current?.client_language ?? null
  // an answer goes through translation when both languages are known and differ; AI suggestions do not
  const translating = myLanguage !== null && clientLanguage !== null && clientLanguage !== myLanguage && editing === null

  // the client's messages the reader has no translation of yet: the latest ten, one request each
  useEffect(() => {
    if (!myLanguage || openId === null || !messages.data) return
    const waiting = messages.data
      .filter(message => message.direction === 'in'
        && !(message.translation && message.translation_language === myLanguage)
        && !asked.current.has(`${message.id}:${myLanguage}`))
      .slice(-10)
    if (waiting.length === 0) return
    const id = openId
    void (async () => {
      for (const message of waiting) {
        asked.current.add(`${message.id}:${myLanguage}`)
        try {
          const { data } = await api.post<Message>(`/inbox/conversations/${id}/messages/${message.id}/translate`)
          queryClient.setQueryData<Message[]>(['inbox-messages', id],
            old => old?.map(item => (item.id === data.id ? data : item)))
        } catch {
          // no model answered: the original stays readable, the next visit asks again
        }
      }
      await queryClient.invalidateQueries({ queryKey: LIST_KEY })
    })()
  }, [messages.data, myLanguage, openId, queryClient])

  const translate = async () => {
    if (openId === null || !text.trim()) return
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Preview>(`/inbox/conversations/${openId}/translation-preview`, { text: text.trim() })
      setPreview(data)
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.translateFailed')))
    } finally {
      setBusy(false)
    }
  }

  const sendTranslation = async (acceptMismatches: boolean) => {
    if (openId === null || !preview) return
    const id = openId
    const body = { text: text.trim(), translation: preview.translation, ...(acceptMismatches ? { accept_mismatches: true } : {}) }
    await deliver(id, () => api.post<Message>(`/inbox/conversations/${id}/messages`, body))
  }

  const send = async (event: FormEvent) => {
    event.preventDefault()
    if (openId === null || !text.trim()) return
    if (translating) {
      await translate()
      return
    }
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

  if (list.isError) return <QueryError retry={() => list.refetch()} error={list.error} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">{t('inbox.title')}</h1>
        <p className="page-subtitle">{t('inbox.subtitle')}</p>
      </div>
      {aiOn && ai.data && !isStaff && <AiModeCard mode={ai.data.mode} />}
      {translationSettings.data && (!isStaff || translationSettings.data.enabled) && <TranslationCard settings={translationSettings.data} canSwitch={!isStaff} />}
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
                    <StatusBadge tone="neutral">{t(`channels.channel.${item.channel}` as TranslationKey, item.channel)}</StatusBadge>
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
                        <MessageText message={message} language={myLanguage} original={shownOriginal.has(message.id)}
                          onToggle={() => setShownOriginal(old => {
                            const next = new Set(old)
                            if (next.has(message.id)) next.delete(message.id)
                            else next.add(message.id)
                            return next
                          })} />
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
                  onChange={(event) => { setText(event.target.value); setPreview(null) }} />
                {myLanguage && !clientLanguage && (
                  <p className="text-[13px] text-[var(--workspace-muted)]">{t('inbox.translateUnknownLanguage')}</p>
                )}
                {preview && (
                  <div className="grid gap-1 rounded-lg border border-[var(--workspace-line)] p-3">
                    <span className="text-[13px] font-medium text-[var(--workspace-muted)]">{t('inbox.translationPreview')}</span>
                    <p className="whitespace-pre-wrap text-sm text-[var(--workspace-ink)]">{preview.translation}</p>
                    {preview.mismatches.length > 0 && (
                      <p role="alert" className="text-sm text-[var(--tint-red-ink)]">
                        {t('inbox.translationMismatch')} {preview.mismatches.join(', ')}
                      </p>
                    )}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {!translating && <Button type="submit" disabled={busy || !text.trim()}>{t('inbox.send')}</Button>}
                  {translating && !preview && (
                    <Button type="submit" disabled={busy || !text.trim()}>{t('inbox.translate')}</Button>
                  )}
                  {translating && preview && preview.mismatches.length === 0 && (
                    <Button disabled={busy} onClick={() => sendTranslation(false)}>{t('inbox.sendTranslation')}</Button>
                  )}
                  {translating && preview && preview.mismatches.length > 0 && (
                    <Button variant="danger" disabled={busy} onClick={() => sendTranslation(true)}>{t('inbox.sendAnyway')}</Button>
                  )}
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


// R14: a translated message shows the reader's language; the other side is one click away.
function MessageText({ message, language, original, onToggle }: {
  message: Message; language: string | null; original: boolean; onToggle: () => void
}) {
  const { t } = useTranslation()
  // in: the client's text and its translation; out: what the client got and what the person wrote
  const other = message.direction === 'in'
    ? (language && message.translation && message.translation_language === language ? message.translation : null)
    : message.original_text ?? null
  const shown = other !== null && !original ? other : message.text
  return (
    <>
      <p className="whitespace-pre-wrap text-sm text-[var(--workspace-ink)]">{shown}</p>
      {other !== null && (
        <button type="button" onClick={onToggle} aria-pressed={original}
          className="mt-1 text-[11px] text-[var(--workspace-muted)] underline">
          {original ? t('inbox.translated') : message.direction === 'in' ? t('inbox.original') : t('inbox.clientGot')}
        </button>
      )}
    </>
  )
}


// R14: those who run the salon turn translated chats on; everyone picks the language they write in.
// the salon's switch is the owner's; staff in the inbox only choose the language they write in
function TranslationCard({ settings, canSwitch }: { settings: TranslationSettings; canSwitch: boolean }) {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const names = (() => {
    try {
      return new Intl.DisplayNames([locale], { type: 'language' })
    } catch {
      return null
    }
  })()

  const save = async (body: Schema<'TranslationSettingsIn'>) => {
    setSaving(true)
    setError('')
    try {
      const { data } = await api.put<TranslationSettings>('/inbox/translation-settings', body)
      queryClient.setQueryData(TRANSLATION_KEY, data)
    } catch (err) {
      setError(apiErrorMessage(err, t('inbox.translationSaveFailed')))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="ui-card grid gap-2 p-4 sm:p-5">
      <label className="flex items-center gap-2 text-sm font-medium text-[var(--workspace-ink)]">
        <input type="checkbox" disabled={saving || !canSwitch} checked={settings.enabled} aria-describedby="inbox-translation-hint"
          onChange={(event) => save({ enabled: event.target.checked })} />
        {t('inbox.translationTitle')}
      </label>
      <p id="inbox-translation-hint" className="text-[13px] text-[var(--workspace-muted)]">{t('inbox.translationHint')}</p>
      {settings.enabled && (
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="inbox-language" className="text-sm font-medium text-[var(--workspace-ink)]">{t('inbox.myLanguage')}</label>
          <select id="inbox-language" className="ui-input w-auto" disabled={saving} value={settings.language ?? ''}
            onChange={(event) => save({ language: event.target.value || null })}>
            <option value="">{t('inbox.myLanguageNone')}</option>
            {settings.languages.map(code => (
              <option key={code} value={code}>{names?.of(code) ?? code}</option>
            ))}
          </select>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
