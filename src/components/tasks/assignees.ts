import { useQuery } from '@tanstack/react-query'
import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useAuthStore } from '../../store/authStore'

export type Assignee = { id: number; name: string }

// owners, admins and a solo specialist run the salon; staff (someone employs them) work in it
export function useRunsSalon() {
  const user = useAuthStore(state => state.user)
  return user?.role === 'admin' || user?.role === 'business_owner' || (user?.role === 'specialist' && !user.employer_id)
}

/** Who a task can go to: the salon's active people for those who run it; staff give tasks only to themselves. */
export function useAssignees() {
  const user = useAuthStore(state => state.user)
  const runsSalon = useRunsSalon()
  const staff = useQuery({
    queryKey: ['employees', 'active'],
    queryFn: async () => (await api.get<Schema<'EmployeeOut'>[]>('/employees/', { params: { is_active: true } })).data,
    enabled: runsSalon,
  })
  const me: Assignee[] = user ? [{ id: user.id, name: String(user.full_name ?? `#${user.id}`) }] : []
  const others: Assignee[] = (staff.data ?? [])
    .filter(row => row.employee_user_id && row.employee_user_id !== user?.id)
    .map(row => ({ id: Number(row.employee_user_id), name: String(row.employee_user?.full_name ?? `#${row.employee_user_id}`) }))
  return { runsSalon, assignees: runsSalon ? [...me, ...others] : me, failed: staff.isError, retry: staff.refetch }
}

/** A datetime-local value in the browser's time as the api's UTC instant; empty stays empty. */
export const dueToIso = (value: string) => value ? new Date(value).toISOString() : null
