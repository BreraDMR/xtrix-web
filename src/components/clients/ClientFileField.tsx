import { useState } from 'react'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import { isStoredFile } from './fieldValue'

type Field = Schema<'ClientFieldOut'>
type FieldValue = Schema<'ClientFieldValueOut'>

const MAX_BYTES = 10 * 1024 * 1024
const ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf'

const size = (bytes: number) => (bytes >= 1024 * 1024
  ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`)

type Props = {
  clientId: number
  field: Field
  value: unknown
  canEdit: boolean
  // the card's values after an upload (the new value) or a removal (null)
  onChange: (fieldId: number, value: FieldValue | null) => void
}

// A salon field of type "file" (W94): uploaded, downloaded and removed right away, outside the values form.
export default function ClientFileField({ clientId, field, value, canEdit, onChange }: Props) {
  const { t } = useTranslation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const file = isStoredFile(value) ? value : null
  const base = `/clients/${clientId}/fields/${field.id}/file`
  const title = field.required ? `${field.label} *` : field.label

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(apiErrorMessage(err, t('clientFields.error')))
    } finally {
      setBusy(false)
    }
  }

  const upload = (picked: File) => {
    if (picked.size > MAX_BYTES) {
      setError(t('clientFields.fileTooLarge'))
      return
    }
    void run(async () => {
      const form = new FormData()
      form.append('file', picked, picked.name)
      const { data } = await api.post<FieldValue>(base, form, { headers: { 'Content-Type': 'multipart/form-data' } })
      onChange(field.id, data)
    })
  }

  const download = () => run(async () => {
    if (!file) return
    const { data } = await api.get(file.url, { responseType: 'blob' })
    const url = URL.createObjectURL(data as Blob)
    const link = document.createElement('a')
    link.href = url
    link.download = file.filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  })

  const remove = () => {
    if (!file || !window.confirm(t('clientFields.fileRemoveConfirm').replace('{name}', file.filename))) return
    void run(async () => {
      await api.delete(base)
      onChange(field.id, null)
    })
  }

  return (
    <div>
      <p className="text-sm font-medium text-[var(--workspace-ink)]">{title}</p>
      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
        {file ? (
          <>
            <span className="min-w-0 break-all text-[var(--workspace-ink)]">{file.filename}</span>
            <span className="text-[var(--workspace-muted)]">{size(file.size_bytes)}</span>
            <Button type="button" variant="secondary" disabled={busy} onClick={() => void download()}
              aria-label={`${t('clientFields.fileDownload')} ${file.filename}`}>
              {t('clientFields.fileDownload')}
            </Button>
          </>
        ) : (
          <span className="text-[var(--workspace-muted)]">{t('clientFields.fileNone')}</span>
        )}
        {canEdit && (
          <label className="ui-button ui-button-secondary cursor-pointer">
            {file ? t('clientFields.fileReplace') : t('clientFields.fileUpload')}
            <input type="file" accept={ACCEPT} className="sr-only" disabled={busy}
              aria-label={`${t('clientFields.fileUpload')}: ${field.label}`}
              onChange={(event) => {
                const picked = event.target.files?.[0]
                event.target.value = ''
                if (picked) upload(picked)
              }} />
          </label>
        )}
        {canEdit && file && !field.required && (
          <Button type="button" variant="secondary" disabled={busy} onClick={remove}
            aria-label={`${t('clientFields.fileRemove')} ${file.filename}`}>
            {t('clientFields.fileRemove')}
          </Button>
        )}
      </div>
      {canEdit && <p className="mt-1 text-xs text-[var(--workspace-muted)]">{t('clientFields.fileHint')}</p>}
      {error && <p role="alert" className="mt-1 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
