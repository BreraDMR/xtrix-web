import { useId, useState, type FormEvent } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import api from '../api/client'
import type { Schema } from '../api/types'
import { useTranslation } from '../hooks/useTranslation'
import Button from '../ui/Button'
import Input from '../ui/Input'

// Vercel hands the build's commit to Vite builds; local builds have none
const APP_VERSION = `web ${(import.meta.env.VITE_VERCEL_GIT_COMMIT_SHA ?? '').slice(0, 7) || 'local'}`

// XT-1208: «Write to us» under the help topics. The api says whether support has an address; without it there is no
// form. Only what the user types goes, plus the screen, the app version and the language.
export default function HelpWriteToUs({ screen }: { screen: string }) {
  const { t, locale } = useTranslation()
  const id = useId()
  const [message, setMessage] = useState('')
  const [contact, setContact] = useState('')
  const config = useQuery({ queryKey: ['support-config'], retry: false, staleTime: 10 * 60 * 1000,
    queryFn: async ({ signal }) => (await api.get<Schema<'SupportConfigOut'>>('/support/config', { signal })).data })
  const send = useMutation({
    mutationFn: async (body: Schema<'SupportMessageIn'>) => (await api.post<Schema<'SupportMessageOut'>>('/support/messages', body)).data,
    onSuccess: () => { setMessage(''); setContact('') },
  })
  if (!config.data?.enabled) return null
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!message.trim() || send.isPending) return
    send.mutate({ message: message.trim(), contact: contact.trim() || undefined, screen, language: locale, app_version: APP_VERSION })
  }
  return (
    <section aria-labelledby={`${id}-title`} className="space-y-3 border-t border-[var(--workspace-line)] pt-4">
      <h3 id={`${id}-title`} className="font-semibold">{t('help.writeTitle')}</h3>
      <p className="text-sm text-[var(--workspace-muted)]">{t('help.writeHint')}</p>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label htmlFor={`${id}-message`} className="mb-1 block text-sm font-medium">{t('help.writeMessage')}</label>
          <textarea id={`${id}-message`} value={message} maxLength={4000} rows={4} required
            onChange={(event) => { setMessage(event.target.value); if (send.isSuccess || send.isError) send.reset() }}
            className="ui-input w-full" />
        </div>
        <div>
          <label htmlFor={`${id}-contact`} className="mb-1 block text-sm font-medium">{t('help.writeContact')}</label>
          <Input id={`${id}-contact`} value={contact} maxLength={200} onChange={(event) => setContact(event.target.value)} />
        </div>
        {send.isSuccess && <p role="status" className="text-sm text-[var(--workspace-ink)]">{t('help.writeSent')}</p>}
        {send.isError && <p role="alert" className="rounded-lg bg-[var(--tint-red)] p-3 text-sm text-[var(--tint-red-ink)]">{t('help.writeFailed')}</p>}
        <Button type="submit" disabled={!message.trim() || send.isPending}>{t('help.writeSend')}</Button>
      </form>
    </section>
  )
}
