import { useQuery } from '@tanstack/react-query'
import api from '../api/client'
import type { Schema } from '../api/types'

export const CALENDAR_FEED_KEY = ['calendar-feed'] as const

// H2: whether the user has a calendar link. The card and its line in the settings menu share this.
export function useCalendarFeed() {
  return useQuery<Schema<'CalendarFeedOut'>>({
    queryKey: CALENDAR_FEED_KEY,
    queryFn: async () => (await api.get<Schema<'CalendarFeedOut'>>('/users/me/calendar-feed')).data,
    retry: false,
  })
}
