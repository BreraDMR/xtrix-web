import { useQuery } from '@tanstack/react-query'
import api from '../api/client'
import type { Schema } from '../api/types'

export type MyPermissions = Schema<'MyPermissionsOut'>

// What the signed-in staff member may do, by section (I1): their role, or the old checkboxes spelled as sections.
export function useMyPermissions(userId: number | undefined, enabled: boolean) {
  return useQuery<MyPermissions>({
    queryKey: ['businesses-me-roles-mine', userId],
    queryFn: async ({ signal }) => (await api.get<MyPermissions>('/businesses/me/roles/mine', { signal })).data,
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}
