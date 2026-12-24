import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'

type Key = Schema<'ApiKeyOut'>
type Issued = Schema<'ApiKeyIssuedOut'>
type Hook = Schema<'WebhookOut'>
type Created = Schema<'WebhookCreatedOut'>

const KEYS = ['salon-api-keys'] as const
const HOOKS = ['salon-webhooks'] as const

// R22: read-only API keys (clients, visits, services) and signed visit webhooks of the salon.
export default function SalonApiCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const keys = useQuery<Key[]>({ queryKey: KEYS, queryFn: async () => (await api.get<Key[]>('/businesses/me/api-keys')).data })
  const hooks = useQuery<Hook[]>({ queryKey: HOOKS, queryFn: async () => (await api.get<Hook[]>('/businesses/me/webhooks')).data })
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [shownKey, setShownKey] = useState('')
  const [shownSecret, setShownSecret] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(apiErrorMessage(err, t('salonApi.failed')))
    } finally {
      setBusy(false)
    }
  }

  const issue = (event: FormEvent) => {
    event.preventDefault()
    void run(async () => {
      const { data } = await api.post<Issued>('/businesses/me/api-keys', { name: name.trim() })
      setShownKey(data.key)
      setName('')
      await queryClient.invalidateQueries({ queryKey: KEYS })
    })
  }
  const revoke = (row: Key) => {
    if (!window.confirm(t('salonApi.confirmRevoke').replace('{name}', row.name))) return
    void run(async () => {
      await api.delete(`/businesses/me/api-keys/${row.id}`)
      await queryClient.invalidateQueries({ queryKey: KEYS })
    })
  }
  const addHook = (event: FormEvent) => {
    event.preventDefault()
    void run(async () => {
      const { data } = await api.post<Created>('/businesses/me/webhooks', { url: url.trim() })
      setShownSecret(data.secret)
      setUrl('')
      await queryClient.invalidateQueries({ queryKey: HOOKS })
    })
  }
  const removeHook = (row: Hook) => {
    if (!window.confirm(t('salonApi.confirmRemove').replace('{url}', row.url))) return
    void run(async () => {
      await api.delete(`/businesses/me/webhooks/${row.id}`)
      await queryClient.invalidateQueries({ queryKey: HOOKS })
    })
  }

  const once = (label: string, value: string) => (
    <div role="status" className="mt-3 rounded-xl bg-[var(--tint-green)] px-4 py-3 text-sm text-[var(--tint-green-ink)]">
      <p>{label}</p>
      <code className="mt-1 block break-all font-mono text-[13px]">{value}</code>
    </div>
  )

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('salonApi.title')}</h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">{t('salonApi.hint')}</p>

      <section aria-label={t('salonApi.keys')}>
        <h3 className="mb-2 text-sm font-semibold">{t('salonApi.keys')}</h3>
        <ul className="mb-3 divide-y divide-[var(--workspace-line)] text-sm">
          {(keys.data ?? []).map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span>
                <span className="font-medium">{row.name}</span>{' '}
                <code className="font-mono text-[var(--workspace-muted)]">{row.prefix}…</code>
              </span>
              <Button variant="secondary" disabled={busy} aria-label={`${t('salonApi.revoke')} ${row.name}`}
                onClick={() => revoke(row)}>{t('salonApi.revoke')}</Button>
            </li>
          ))}
        </ul>
        <form onSubmit={issue} className="flex flex-wrap items-end gap-3">
          <div className="grid min-w-[12rem] flex-1 gap-1">
            <label htmlFor="salon-api-key-name" className="text-sm">{t('salonApi.keyName')}</label>
            <Input id="salon-api-key-name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
          </div>
          <Button type="submit" disabled={busy || !name.trim()}>{t('salonApi.issue')}</Button>
        </form>
        {shownKey && once(t('salonApi.keyOnce'), shownKey)}
      </section>

      <section aria-label={t('salonApi.webhooks')} className="mt-6">
        <h3 className="mb-1 text-sm font-semibold">{t('salonApi.webhooks')}</h3>
        <p className="mb-2 text-xs text-[var(--workspace-subtle)]">{t('salonApi.webhooksHint')}</p>
        <ul className="mb-3 divide-y divide-[var(--workspace-line)] text-sm">
          {(hooks.data ?? []).map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span className="min-w-0 break-all">
                {row.url}
                {row.last_status === 'error' && row.last_error && (
                  <span className="ml-2 text-xs text-[var(--tint-red-ink)]">{row.last_error}</span>
                )}
              </span>
              <Button variant="secondary" disabled={busy} aria-label={`${t('salonApi.remove')} ${row.url}`}
                onClick={() => removeHook(row)}>{t('salonApi.remove')}</Button>
            </li>
          ))}
        </ul>
        <form onSubmit={addHook} className="flex flex-wrap items-end gap-3">
          <div className="grid min-w-[16rem] flex-1 gap-1">
            <label htmlFor="salon-webhook-url" className="text-sm">{t('salonApi.webhookUrl')}</label>
            <Input id="salon-webhook-url" type="url" value={url} maxLength={500} placeholder="https://"
              onChange={(e) => setUrl(e.target.value)} />
          </div>
          <Button type="submit" disabled={busy || !url.trim()}>{t('salonApi.addWebhook')}</Button>
        </form>
        {shownSecret && once(t('salonApi.secretOnce'), shownSecret)}
      </section>
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
