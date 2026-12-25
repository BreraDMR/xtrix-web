import { useEffect, useId, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import QueryError from '../QueryError'
import PhotoThumb from './PhotoThumb'

type Work = Schema<'VisitWorkOut'>
type Kind = 'before' | 'after'

/** The formula and before/after photos of a visit (R9); its own Save, it sits inside the visit form. */
export default function VisitWork({ visitId }: { visitId: number }) {
  const { t } = useTranslation()
  const id = useId()
  const queryClient = useQueryClient()
  const key = ['visit-work', visitId]
  const work = useQuery({ queryKey: key, queryFn: async () => (await api.get<Work>(`/visits/${visitId}/work`)).data })
  const [formula, setFormula] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  useEffect(() => { setFormula(work.data?.formula ?? '') }, [work.data?.formula])

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: key })
    void queryClient.invalidateQueries({ queryKey: ['client-work'] })
  }
  const fail = (err: unknown) => setError(apiErrorMessage(err, t('visitWork.failed')))
  const save = useMutation({
    mutationFn: async () => (await api.put<Work>(`/visits/${visitId}/work`, { formula: formula.trim() || null })).data,
    onSuccess: data => { queryClient.setQueryData(key, data); setError(''); setSaved(true); void queryClient.invalidateQueries({ queryKey: ['client-work'] }) },
    onError: fail,
  })
  const upload = useMutation({
    mutationFn: async ({ kind, file }: { kind: Kind; file: File }) => {
      const form = new FormData()
      form.append('file', file, file.name)
      return (await api.post(`/visits/${visitId}/work/photos`, form, {
        headers: { 'Content-Type': 'multipart/form-data' }, params: { kind } })).data
    },
    onSuccess: () => { setError(''); refresh() },
    onError: fail,
  })
  const remove = useMutation({
    mutationFn: async (photoId: number) => { await api.delete(`/visits/${visitId}/work/photos/${photoId}`) },
    onSuccess: () => { setError(''); refresh() },
    onError: fail,
  })

  if (work.isError) return <QueryError retry={() => void work.refetch()} />
  if (!work.data) return null
  const picker = (kind: Kind) => (
    <label className="ui-button ui-button-secondary cursor-pointer">
      {kind === 'before' ? t('visitWork.addBefore') : t('visitWork.addAfter')}
      <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only"
        aria-label={kind === 'before' ? t('visitWork.addBefore') : t('visitWork.addAfter')}
        disabled={upload.isPending}
        onChange={event => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) upload.mutate({ kind, file })
        }} />
    </label>
  )

  return (
    <fieldset className="min-w-0 space-y-3">
      <legend className="mb-1 text-sm font-semibold">{t('visitWork.title')}</legend>
      <label htmlFor={`${id}-formula`} className="block text-xs font-medium">{t('visitWork.formula')}</label>
      <textarea id={`${id}-formula`} value={formula} maxLength={5000} rows={3} className="ui-input min-h-20 w-full resize-y"
        onChange={event => { setFormula(event.target.value); setSaved(false) }} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="secondary" disabled={save.isPending || formula === (work.data.formula ?? '')}
          onClick={() => save.mutate()}>{t('visitWork.saveFormula')}</Button>
        {saved && <span role="status" className="text-xs text-[var(--workspace-muted)]">{t('visitWork.saved')}</span>}
      </div>
      {!!work.data.photos?.length && (
        <div className="flex flex-wrap gap-3">
          {work.data.photos.map(photo => <PhotoThumb key={photo.id} photo={photo} onDelete={() => remove.mutate(photo.id)} />)}
        </div>
      )}
      <div className="flex flex-wrap gap-2">{picker('before')}{picker('after')}</div>
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </fieldset>
  )
}
