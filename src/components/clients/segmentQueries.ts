import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import type { Schema } from '../../api/types'
import type { TranslationKey } from '../../i18n/translations'

export type SegmentCount = Schema<'ClientSegmentCountOut'>
export type SavedSegment = Schema<'ClientSegmentOut'>
export type SegmentKey = SegmentCount['key']
export type SegmentFilters = Schema<'ClientSegmentFilters'>

export const SEGMENTS_KEY = ['client-segments']
export const segmentNames: Record<SegmentKey, TranslationKey> = {
  new: 'clientSegments.new', returning: 'clientSegments.returning', lost: 'clientSegments.lost',
  sleeping: 'clientSegments.sleeping', no_next_visit: 'clientSegments.no_next_visit',
  birthday_week: 'clientSegments.birthday_week', vip: 'clientSegments.vip', no_show: 'clientSegments.no_show',
  debtors: 'clientSegments.debtors',
}

export function useBuiltinSegments() {
  return useQuery<SegmentCount[]>({
    queryKey: [...SEGMENTS_KEY, 'builtin'],
    queryFn: async () => (await api.get<SegmentCount[]>('/businesses/me/client-segments/builtin')).data,
    staleTime: 60_000,
  })
}

export function useSavedSegments() {
  return useQuery<SavedSegment[]>({
    queryKey: SEGMENTS_KEY,
    queryFn: async () => (await api.get<SavedSegment[]>('/businesses/me/client-segments')).data,
  })
}

