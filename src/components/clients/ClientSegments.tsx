import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import { useTranslation } from '../../hooks/useTranslation'
import { useAuthStore } from '../../store/authStore'
import { useMyPermissions } from '../../hooks/useMyPermissions'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import Select from '../../ui/Select'

import { SEGMENTS_KEY, segmentNames, useBuiltinSegments, useSavedSegments, type SegmentFilters } from './segmentQueries'

// Ready-made segments (D3) with how many clients each has right now.
export function ClientSegmentPicker({ value, onChange }: { value: string; onChange: (segment: string) => void }) {
  const { t } = useTranslation()
  const counts = useBuiltinSegments()
  const list = Array.isArray(counts.data) ? counts.data : []
  if (list.length === 0) return null
  return (
    <Select aria-label={t('clientSegments.segment')} value={value} onChange={(e) => onChange(e.target.value)} className="w-full sm:w-auto">
      <option value="">{t('clientSegments.all')}</option>
      {list.map((item) => <option key={item.key} value={item.key}>{`${t(segmentNames[item.key])} (${item.clients})`}</option>)}
    </Select>
  )
}

// Saved segments (D3): one click applies the filters; the owner (or a role, W64) saves the current ones and deletes them.
export function SavedSegments({ current, onApply }: { current: SegmentFilters; onApply: (filters: SegmentFilters) => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const user = useAuthStore((state) => state.user)
  // W64: a staff role (not the old checkboxes) with "clients: edit" keeps the segments too
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user?.employer_id)
  const myPermissions = useMyPermissions(user?.id, isStaff).data
  const isOwner = (user?.role === 'business_owner' && !user?.employer_id)
    || (isStaff && !!myPermissions?.role && myPermissions.sections.clients === 'edit')
  const saved = useSavedSegments()
  const [naming, setNaming] = useState(false)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const list = Array.isArray(saved.data) ? saved.data : []
  const hasFilters = Object.values(current).some((value) => value !== undefined && value !== null && value !== '')

  const run = async (request: () => Promise<unknown>) => {
    setError('')
    try {
      await request()
      await queryClient.invalidateQueries({ queryKey: SEGMENTS_KEY })
      return true
    } catch (err) {
      setError(apiErrorMessage(err, t('clientSegments.saveFailed')))
      return false
    }
  }

  const save = async () => {
    const cleaned = name.trim()
    if (!cleaned) return
    if (await run(() => api.post('/businesses/me/client-segments', { name: cleaned, filters: current }))) {
      setNaming(false)
      setName('')
    }
  }

  if (list.length === 0 && !(isOwner && hasFilters)) return null
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={t('clientSegments.saved')} role="group">
      {list.map((segment) => (
        <span key={segment.id} className="inline-flex items-center gap-1">
          <Button variant="secondary" onClick={() => onApply(segment.filters as SegmentFilters)}>
            {`${segment.name} (${segment.clients})`}
          </Button>
          {isOwner && (
            <Button variant="quiet" aria-label={`${t('clientSegments.delete')}: ${segment.name}`}
              onClick={() => void run(() => api.delete(`/businesses/me/client-segments/${segment.id}`))}>×</Button>
          )}
        </span>
      ))}
      {isOwner && hasFilters && (naming
        ? <Input aria-label={t('clientSegments.name')} value={name} maxLength={80} autoFocus className="w-full sm:w-56"
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') { event.preventDefault(); void save() }
            if (event.key === 'Escape') { setNaming(false); setName('') }
          }} />
        : <Button variant="quiet" onClick={() => setNaming(true)}>{t('clientSegments.saveAs')}</Button>)}
      {error && <p role="alert" className="w-full text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
