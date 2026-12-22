import { useId, useState } from 'react'
import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import { useRunsSalon } from '../tasks/assignees'

type Erased = Schema<'ClientEraseOut'>

const same = (a: string, b: string) =>
  a.trim().split(/\s+/).join(' ').toLocaleLowerCase() === b.trim().split(/\s+/).join(' ').toLocaleLowerCase()

/** R15: the client asks for their data or to be forgotten; only those who run the salon do it. */
export default function ClientPrivacy({ clientId, clientName, onErased }: {
  clientId: number; clientName: string; onErased: (result: Erased) => void
}) {
  const { t } = useTranslation()
  const id = useId()
  const runsSalon = useRunsSalon()
  const [asking, setAsking] = useState(false)
  const [typed, setTyped] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (!runsSalon) return null

  const run = async (action: () => Promise<void>, fallback: string) => {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(apiErrorMessage(err, fallback))
    } finally {
      setBusy(false)
    }
  }

  const download = () => run(async () => {
    const { data } = await api.get(`/clients/${clientId}/personal-data`, { responseType: 'blob' })
    const url = URL.createObjectURL(data as Blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `xtrix-client-${clientId}.zip`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }, t('clientPrivacy.exportFailed'))

  const erase = () => run(async () => {
    const { data } = await api.post<Erased>(`/clients/${clientId}/erase`, { confirm_name: typed })
    setAsking(false)
    setTyped('')
    onErased(data)
  }, t('clientPrivacy.eraseFailed'))

  return (
    <div>
      <h2 className="mb-2 text-base font-semibold text-[var(--workspace-ink)]">{t('clientPrivacy.title')}</h2>
      <p className="mb-3 text-xs leading-relaxed text-[var(--workspace-muted)]">{t('clientPrivacy.description')}</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => void download()} disabled={busy}>{t('clientPrivacy.export')}</Button>
        {!asking && (
          <Button variant="danger" onClick={() => setAsking(true)} disabled={busy}>{t('clientPrivacy.erase')}</Button>
        )}
      </div>
      {asking && (
        <div className="mt-3 space-y-2">
          <p className="text-sm">{t('clientPrivacy.confirmText')}</p>
          <label htmlFor={`${id}-name`} className="block text-xs font-medium">{t('clientPrivacy.typeName')}</label>
          <Input id={`${id}-name`} value={typed} autoComplete="off" onChange={event => setTyped(event.target.value)} />
          <div className="flex flex-wrap gap-2">
            <Button variant="danger" onClick={() => void erase()} disabled={busy || !same(typed, clientName)}>
              {t('clientPrivacy.confirm')}
            </Button>
            <Button variant="quiet" onClick={() => { setAsking(false); setTyped('') }} disabled={busy}>
              {t('clientPrivacy.cancel')}
            </Button>
          </div>
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
