import { useState } from 'react'
import api from '../../api/client'
import type { QuestionnaireAttachmentOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'

// Files from a visit questionnaire. They come from the API with the staff session (access is
// checked there), so a plain link would not do - the file is fetched and handed to the browser.
export default function QuestionnaireFiles({ files }: { files: QuestionnaireAttachmentOut[] }) {
  const { t } = useTranslation()
  const [busy, setBusy] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)

  const download = async (file: QuestionnaireAttachmentOut) => {
    if (!file.url) return
    setFailed(false)
    setBusy(file.id)
    try {
      const { data } = await api.get(file.url, { responseType: 'blob' })
      const url = URL.createObjectURL(data as Blob)
      const link = document.createElement('a')
      link.href = url
      link.download = file.filename
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch {
      setFailed(true)
    } finally {
      setBusy(null)
    }
  }

  return (
    <>
      <ul className="space-y-1 text-sm">
        {files.map((file) => (
          <li key={file.id} className="flex items-center justify-between gap-3">
            <span className="truncate text-[var(--workspace-ink)]">{file.filename}</span>
            {file.url ? (
              <button
                type="button"
                onClick={() => download(file)}
                disabled={busy === file.id}
                aria-label={`${t('common.download')} ${file.filename}`}
                className="shrink-0 text-[var(--workspace-accent)] underline disabled:opacity-60"
              >
                {t('common.download')}
              </button>
            ) : (
              <span className="shrink-0 text-[var(--workspace-muted)]">
                {(file.size_bytes / 1024).toFixed(0)} KB
              </span>
            )}
          </li>
        ))}
      </ul>
      {failed && (
        <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{t('clientWorkspace.fileUnavailable')}</p>
      )}
    </>
  )
}
