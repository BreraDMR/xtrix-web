import { useId, useState } from 'react'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { QuestionnaireAttachmentOut, QuestionnaireAttachmentUploadOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import LoadingSpinner from '../LoadingSpinner'
import FormError from '../FormError'

// the same limits the api enforces (questionnaire_attachments.py); checked here first so the
// guest does not wait for a 10 MB upload to learn the type is wrong
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
const MAX_BYTES = 10 * 1024 * 1024
const MAX_FILES = 5

function sizeText(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

interface QuestionnaireUploadsProps {
  token: string
  // files are health data too: they go up only once the guest has ticked the consent (W34)
  enabled: boolean
}

// W75: files attached to the visit questionnaire. The api first reserves an attachment,
// then takes the file itself; staff see the uploaded ones in the client workspace.
export default function QuestionnaireUploads({ token, enabled }: QuestionnaireUploadsProps) {
  const { t } = useTranslation()
  const id = useId()
  const [uploaded, setUploaded] = useState<QuestionnaireAttachmentOut[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const headers = { 'X-Questionnaire-Token': token }

  const uploadOne = async (file: File) => {
    const { data: reserved } = await api.post<QuestionnaireAttachmentUploadOut>(
      '/public/questionnaires/attachments',
      { filename: file.name, content_type: file.type, size_bytes: file.size },
      { headers },
    )
    const body = new FormData()
    body.append('file', file, file.name)
    const { data } = await api.post<QuestionnaireAttachmentOut>(reserved.upload_url, body, {
      headers: { ...headers, 'Content-Type': 'multipart/form-data' },
    })
    return data
  }

  const handleFiles = async (files: File[]) => {
    setError('')
    if (files.length === 0) return
    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError(`${file.name}: ${t('questionnaireUploads.wrongType')}`)
        return
      }
      if (file.size > MAX_BYTES) {
        setError(`${file.name}: ${t('questionnaireUploads.tooLarge')}`)
        return
      }
    }
    if (uploaded.length + files.length > MAX_FILES) {
      setError(t('questionnaireUploads.tooMany'))
      return
    }
    setBusy(true)
    try {
      // one by one: the api counts the visit's files under a lock, parallel posts would
      // only race for the same slots
      for (const file of files) {
        const done = await uploadOne(file)
        setUploaded((current) => [...current, done])
      }
    } catch (err) {
      setError(apiErrorMessage(err, t('questionnaireUploads.failed')))
    } finally {
      setBusy(false)
    }
  }

  const full = uploaded.length >= MAX_FILES

  return (
    <div className="rounded-xl border border-[var(--workspace-line)] p-4">
      <p id={`${id}-title`} className="text-sm font-medium">{t('questionnaireUploads.title')}</p>
      <p className="mt-1 text-xs text-[var(--workspace-muted)]">{t('questionnaireUploads.hint')}</p>

      {uploaded.length > 0 && (
        <ul aria-labelledby={`${id}-title`} className="mt-3 space-y-1 text-sm">
          {uploaded.map((file) => (
            <li key={file.id} className="flex justify-between gap-3">
              <span className="min-w-0 truncate">{file.filename}</span>
              <span className="shrink-0 text-xs text-[var(--workspace-muted)]">{sizeText(file.size_bytes)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label
          className={`ui-button ui-button-secondary ${enabled && !busy && !full ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
        >
          {t('questionnaireUploads.pick')}
          <input
            type="file"
            multiple
            accept={ALLOWED_TYPES.join(',')}
            className="sr-only"
            aria-label={t('questionnaireUploads.pick')}
            disabled={!enabled || busy || full}
            onChange={(event) => {
              const files = Array.from(event.target.files ?? [])
              event.target.value = ''
              void handleFiles(files)
            }}
          />
        </label>
        {busy && (
          <span role="status" className="flex items-center gap-2 text-xs text-[var(--workspace-muted)]">
            <LoadingSpinner size="sm" />
            {t('questionnaireUploads.uploading')}
          </span>
        )}
      </div>
      {!enabled && (
        <p className="mt-2 text-xs text-[var(--workspace-muted)]">{t('questionnaireUploads.needConsent')}</p>
      )}
      {error && <FormError message={error} />}
    </div>
  )
}
