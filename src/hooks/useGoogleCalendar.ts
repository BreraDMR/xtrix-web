import { useQuery } from '@tanstack/react-query'
import api from '../api/client'
import type { Schema } from '../api/types'

export const GOOGLE_CALENDAR_KEY = ['google-calendar'] as const

// H3: whether the master's visits go into their Google Calendar. The card and its line in the settings menu share this.
export function useGoogleCalendar() {
  return useQuery<Schema<'GoogleCalendarStateOut'>>({
    queryKey: GOOGLE_CALENDAR_KEY,
    queryFn: async () => (await api.get<Schema<'GoogleCalendarStateOut'>>('/users/me/google-calendar')).data,
    retry: false,
  })
}
