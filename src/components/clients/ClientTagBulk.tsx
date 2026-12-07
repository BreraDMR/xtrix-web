import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import { CLIENT_TAGS_KEY } from '../business/clientTags'

// Add or remove one tag on the clients ticked in the list (D2). The api checks the right to edit clients.
export default function ClientTagBulk({ clientIds, onDone }: { clientIds: number[]; onDone: () => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [tag, setTag] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const cleaned = tag.trim().replace(/\s+/g, ' ')

  const apply = async (action: 'add' | 'remove') => {
    if (!cleaned) return
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const { data } = await api.post<Schema<'ClientTagChangedOut'>>('/businesses/me/client-tags/apply',
        { client_ids: clientIds, [action]: [cleaned] })
      setMessage(t('clients.tagBulkDone').replace('{count}', String(data.changed)))
      setTag('')
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: CLIENT_TAGS_KEY }),
        queryClient.invalidateQueries({ queryKey: ['client-profile'] }),
        queryClient.invalidateQueries({ queryKey: ['clients'] }),
      ])
      onDone()
    } catch (err) {
      setError(apiErrorMessage(err, t('clients.tagBulkFailed')))
    } finally {
      setBusy(false)
    }
  }

  if (clientIds.length === 0) {
    return message ? <p role="status" className="px-4 py-2 text-sm text-[var(--workspace-muted)] sm:px-5">{message}</p> : null
  }
  const label = t('booking.selectedCount').replace('{n}', String(clientIds.length))
  return (
    <div role="group" aria-label={label}
      className="flex flex-wrap items-center gap-2 border-b border-[var(--workspace-line)] px-4 py-3 sm:px-5">
      <span className="text-sm font-medium text-[var(--workspace-ink)]">{label}</span>
      <Input aria-label={t('clients.tagBulkInput')} placeholder={t('clientWorkspace.tagPlaceholder')} value={tag} maxLength={40}
        className="min-w-0 flex-1 sm:max-w-xs" onChange={(event) => setTag(event.target.value)} />
      <Button variant="secondary" disabled={busy || !cleaned} onClick={() => void apply('add')}>{t('clients.tagBulkAdd')}</Button>
      <Button variant="quiet" disabled={busy || !cleaned} onClick={() => void apply('remove')}>{t('clients.tagBulkRemove')}</Button>
      {message && <p role="status" className="w-full text-sm text-[var(--workspace-muted)]">{message}</p>}
      {error && <p role="alert" className="w-full text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
