import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import type { Schema } from '../../api/types'

export type SalonTag = Schema<'ClientTagOut'>
export type TagColor = NonNullable<SalonTag['color']>

// the web's tint tokens; the api accepts exactly these
export const TAG_COLORS: TagColor[] = ['amber', 'blue', 'green', 'pink', 'red']
// the filter, the client card and the settings read the same list
export const CLIENT_TAGS_KEY = ['client-tags']

export const tagChipClass: Record<TagColor, string> = {
  amber: 'bg-[var(--tint-amber)] text-[var(--tint-amber-ink)]',
  blue: 'bg-[var(--tint-blue)] text-[var(--tint-blue-ink)]',
  green: 'bg-[var(--tint-green)] text-[var(--tint-green-ink)]',
  pink: 'bg-[var(--tint-pink)] text-[var(--tint-pink-ink)]',
  red: 'bg-[var(--tint-red)] text-[var(--tint-red-ink)]',
}

export function useSalonTags() {
  return useQuery<SalonTag[]>({
    queryKey: CLIENT_TAGS_KEY,
    queryFn: async () => (await api.get<SalonTag[]>('/businesses/me/client-tags')).data,
    staleTime: 60_000,
  })
}

export function tagColor(tags: SalonTag[] | undefined, name: string): TagColor | null {
  const key = name.toLowerCase()
  return (Array.isArray(tags) ? tags : []).find((tag) => tag.name.toLowerCase() === key)?.color ?? null
}
