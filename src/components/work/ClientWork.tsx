import { useQuery } from '@tanstack/react-query'
import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import QueryError from '../QueryError'
import PhotoThumb from './PhotoThumb'

/** Formulas and photos of the client's past visits (R9), newest first. */
export default function ClientWork({ clientId }: { clientId: number }) {
  const { t, locale } = useTranslation()
  const work = useQuery({
    queryKey: ['client-work', clientId],
    queryFn: async () => (await api.get<Schema<'ClientWorkOut'>[]>(`/clients/${clientId}/work`)).data,
  })
  if (work.isError) return <QueryError retry={() => void work.refetch()} />
  if (!work.data) return null
  if (!work.data.length) return <p className="text-sm text-[var(--workspace-muted)]">{t('visitWork.none')}</p>
  const day = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' })
  return (
    <ul className="divide-y divide-[var(--workspace-line)]">
      {work.data.map(row => (
        <li key={row.visit_id} className="space-y-2 py-3">
          <p className="text-xs text-[var(--workspace-muted)]">
            {day.format(new Date(row.date_start))}{row.service_name ? ` · ${row.service_name}` : ''}
          </p>
          {row.formula && <p className="whitespace-pre-wrap text-sm [overflow-wrap:anywhere]">{row.formula}</p>}
          {!!row.photos?.length && <div className="flex flex-wrap gap-3">{row.photos.map(photo => <PhotoThumb key={photo.id} photo={photo} />)}</div>}
        </li>
      ))}
    </ul>
  )
}
