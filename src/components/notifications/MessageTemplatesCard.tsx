import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import StatusBadge from '../../ui/StatusBadge'

type Templates = Schema<'MessageTemplatesOut'>
type Template = Schema<'MessageTemplateOut'>
type Preview = Schema<'MessageTemplatePreviewOut'>

const QUERY_KEY = ['message-templates']
const LANGUAGES = ['en', 'ru', 'cs', 'pl', 'de'] as const
const kindLabel = (kind: string) => `templates.kind.${kind}` as TranslationKey

// The salon's own wording of visit messages. Xtrix adds its line under every one of them, so the
// footer is shown here but can't be edited.
// readOnly (W50): a role that may look at the texts but not change them
export default function MessageTemplatesCard({ readOnly = false }: { readOnly?: boolean }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const templates = useQuery<Templates>({
    queryKey: QUERY_KEY,
    queryFn: async () => (await api.get<Templates>('/businesses/me/message-templates')).data,
  })
  const [kind, setKind] = useState('')
  const [language, setLanguage] = useState<string>('en')
  // what the owner typed for the selected message; empty until the first edit
  const [draft, setDraft] = useState<{ key: string; subject: string; body: string } | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  if (!templates.data) return null
  const kinds = [...new Set(templates.data.templates.map((item) => item.kind))]
  const currentKind = kind || kinds[0]
  const current: Template | undefined = templates.data.templates.find(
    (item) => item.kind === currentKind && item.language === language)
  if (!current) return null
  const key = `${currentKind}:${language}`
  const subject = draft?.key === key ? draft.subject : current.subject
  const body = draft?.key === key ? draft.body : current.body

  const choose = (nextKind: string, nextLanguage: string) => {
    setKind(nextKind)
    setLanguage(nextLanguage)
    setDraft(null)
    setPreview(null)
    setError('')
    setNotice('')
  }
  const edit = (field: 'subject' | 'body', value: string) =>
    setDraft({ key, subject, body, [field]: value })

  const run = async (action: () => Promise<void>, failure: TranslationKey) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await action()
    } catch (err) {
      setError(apiErrorMessage(err, t(failure)))
    } finally {
      setBusy(false)
    }
  }

  const save = () => run(async () => {
    await api.put('/businesses/me/message-templates', { kind: currentKind, language, subject, body })
    setDraft(null)
    setNotice(t('templates.saved'))
    await queryClient.invalidateQueries({ queryKey: QUERY_KEY })
  }, 'templates.saveFailed')

  const reset = () => run(async () => {
    await api.delete('/businesses/me/message-templates', { params: { kind: currentKind, language } })
    setDraft(null)
    setPreview(null)
    await queryClient.invalidateQueries({ queryKey: QUERY_KEY })
  }, 'templates.resetFailed')

  const showPreview = () => run(async () => {
    const { data } = await api.post<Preview>('/businesses/me/message-templates/preview',
      { kind: currentKind, language, subject, body })
    setPreview(data)
  }, 'templates.previewFailed')

  return (
    <section className="ui-card p-5 sm:p-6">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('templates.title')}</h2>
        {current.customized && <StatusBadge tone="accent">{t('templates.customized')}</StatusBadge>}
      </div>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">
        {t('templates.hint')} {templates.data.variables.map((name) => `{${name}}`).join(', ')}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-1">
          <label htmlFor="template-kind" className="text-sm font-medium text-[var(--workspace-ink)]">{t('templates.message')}</label>
          <Select id="template-kind" value={currentKind} onChange={(event) => choose(event.target.value, language)}>
            {kinds.map((value) => <option key={value} value={value}>{t(kindLabel(value), value)}</option>)}
          </Select>
        </div>
        <div className="grid gap-1">
          <label htmlFor="template-language" className="text-sm font-medium text-[var(--workspace-ink)]">{t('templates.language')}</label>
          <Select id="template-language" value={language} onChange={(event) => choose(currentKind, event.target.value)}>
            {LANGUAGES.map((value) => <option key={value} value={value}>{value.toUpperCase()}</option>)}
          </Select>
        </div>
      </div>
      <div className="mt-3 grid gap-1">
        <label htmlFor="template-subject" className="text-sm font-medium text-[var(--workspace-ink)]">{t('templates.subject')}</label>
        <Input id="template-subject" value={subject} maxLength={200} readOnly={readOnly} onChange={(event) => edit('subject', event.target.value)} />
      </div>
      <div className="mt-3 grid gap-1">
        <label htmlFor="template-body" className="text-sm font-medium text-[var(--workspace-ink)]">{t('templates.body')}</label>
        <textarea id="template-body" value={body} maxLength={4000} rows={9} className="ui-input resize-y" readOnly={readOnly}
          onChange={(event) => edit('body', event.target.value)} />
      </div>
      <p className="mt-2 text-xs text-[var(--workspace-muted)]">
        {t('templates.footer')} «{templates.data.footer[language] ?? templates.data.footer.en}»
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {!readOnly && <Button disabled={busy} onClick={save}>{t('templates.save')}</Button>}
        <Button variant="secondary" disabled={busy} onClick={showPreview}>{t('templates.preview')}</Button>
        {current.customized && !readOnly && (
          <Button variant="quiet" disabled={busy} onClick={reset}>{t('templates.reset')}</Button>
        )}
      </div>
      {notice && <p role="status" className="mt-3 text-sm text-[var(--workspace-muted)]">{notice}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
      {preview && (
        <div className="mt-4 rounded-lg border border-[var(--workspace-line)] p-3">
          <p className="text-sm font-medium text-[var(--workspace-ink)]">{preview.subject}</p>
          <pre className="mt-2 whitespace-pre-wrap text-sm text-[var(--workspace-muted)]">{preview.text}</pre>
        </div>
      )}
    </section>
  )
}
