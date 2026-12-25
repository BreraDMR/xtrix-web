import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../../api/client'
import { fetchAllServices } from '../../api/services'
import type { EmployeeOut } from '../../api/types'
import { useAuthStore } from '../../store/authStore'

export type AuditNames = { user: (id: number) => string | undefined; service: (id: number) => string | undefined }
export type AuditPerson = { id: number; name: string }

const PAGE = 100

// XT-1196: names for the journal's people and services from the salon's own lists (the whole team, former
// members too); whatever is not there any more (a removed service) stays "#id".
export function useAuditPeople(managesBusiness: boolean) {
  const user = useAuthStore((state) => state.user)
  const employees = useQuery({
    queryKey: ['audit-people', user?.id],
    enabled: managesBusiness,
    retry: false,
    queryFn: async ({ signal }) => {
      const rows: EmployeeOut[] = []
      for (let page = 1; page <= 50; page++) {
        const { data } = await api.get<EmployeeOut[]>('/employees/', { params: { page, per_page: PAGE }, signal })
        const batch = Array.isArray(data) ? data : []
        rows.push(...batch)
        if (batch.length < PAGE) break
      }
      return rows
    },
  })
  const services = useQuery({ queryKey: ['services-all'], retry: false, queryFn: ({ signal }) => fetchAllServices(signal) })

  return useMemo(() => {
    const people = new Map<number, string>()
    if (user) people.set(user.id, user.full_name || `#${user.id}`)
    for (const row of employees.data ?? []) {
      const person = (row.employee_user ?? {}) as { full_name?: unknown; email?: unknown }
      const name = (typeof person.full_name === 'string' && person.full_name.trim()) || (typeof person.email === 'string' && person.email)
      if (name && !people.has(row.employee_user_id)) people.set(row.employee_user_id, name)
    }
    const serviceNames = new Map((services.data ?? []).map((service) => [service.id, service.name]))
    const names: AuditNames = { user: (id) => people.get(id), service: (id) => serviceNames.get(id) }
    const list: AuditPerson[] = [...people].map(([id, name]) => ({ id, name }))
    return { names, people: list }
  }, [user, employees.data, services.data])
}
