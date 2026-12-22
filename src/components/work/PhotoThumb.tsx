import { useEffect, useState } from 'react'
import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'

type Photo = Schema<'VisitPhotoOut'>

// the file needs the staff token, so it comes as a blob, not as a plain <img src>
export default function PhotoThumb({ photo, onDelete }: { photo: Photo; onDelete?: () => void }) {
  const { t } = useTranslation()
  const [src, setSrc] = useState<string | null>(null)
  useEffect(() => {
    let url: string | null = null
    let alive = true
    api.get(photo.url, { responseType: 'blob' }).then(({ data }) => {
      if (!alive) return
      url = URL.createObjectURL(data as Blob)
      setSrc(url)
    }).catch(() => setSrc(null))
    return () => { alive = false; if (url) URL.revokeObjectURL(url) }
  }, [photo.url])
  const label = `${photo.kind === 'before' ? t('visitWork.before') : t('visitWork.after')}: ${photo.filename}`
  return (
    <figure className="relative w-24">
      {src
        ? <a href={src} target="_blank" rel="noreferrer"><img src={src} alt={label} className="h-24 w-24 rounded-md object-cover" /></a>
        : <div className="h-24 w-24 rounded-md bg-[var(--workspace-bg)]" aria-label={label} />}
      <figcaption className="mt-1 text-xs text-[var(--workspace-muted)]">
        {photo.kind === 'before' ? t('visitWork.before') : t('visitWork.after')}
        {onDelete && <button type="button" className="ml-2 underline" aria-label={`${t('visitWork.deletePhoto')}: ${photo.filename}`}
          onClick={onDelete}>×</button>}
      </figcaption>
    </figure>
  )
}
