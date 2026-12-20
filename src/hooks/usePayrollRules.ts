import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import type { PayrollAssignmentOut, PayrollRuleIn, PayrollRuleOut, PayrollSchemeIn, PayrollSchemeOut } from '../api/types'

// Payroll rules, schemes and the employee's scheme from a date (F1.2), owner-level.
export const RULES_KEY = ['payroll-rules']
export const SCHEMES_KEY = ['payroll-schemes']
export const assignmentsKey = (employeeId: number) => ['payroll-assignments', employeeId]

export function usePayrollRules(enabled = true) {
  return useQuery<PayrollRuleOut[]>({
    queryKey: RULES_KEY, enabled, retry: false,
    queryFn: async () => (await api.get<PayrollRuleOut[]>('/payroll/rules')).data,
  })
}

export function usePayrollSchemes(enabled = true) {
  return useQuery<PayrollSchemeOut[]>({
    queryKey: SCHEMES_KEY, enabled, retry: false,
    queryFn: async () => (await api.get<PayrollSchemeOut[]>('/payroll/schemes')).data,
  })
}

export function useSaveRule() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, body }: { id?: number; body: PayrollRuleIn }) =>
      (id ? await api.put<PayrollRuleOut>(`/payroll/rules/${id}`, body) : await api.post<PayrollRuleOut>('/payroll/rules', body)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: RULES_KEY }),
  })
}

export function useSaveScheme() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, body }: { id?: number; body: PayrollSchemeIn }) =>
      (id ? await api.put<PayrollSchemeOut>(`/payroll/schemes/${id}`, body) : await api.post<PayrollSchemeOut>('/payroll/schemes', body)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: SCHEMES_KEY }),
  })
}

export function useArchive(kind: 'rules' | 'schemes') {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => { await api.delete(`/payroll/${kind}/${id}`) },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: kind === 'rules' ? RULES_KEY : SCHEMES_KEY }),
  })
}

export function useAssignments(employeeId: number, enabled = true) {
  return useQuery<PayrollAssignmentOut[]>({
    queryKey: assignmentsKey(employeeId), enabled, retry: false,
    queryFn: async () => (await api.get<PayrollAssignmentOut[]>(`/employees/${employeeId}/payroll-schemes`)).data,
  })
}

export function useAssign(employeeId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (body: { scheme_id: number; valid_from: string }) =>
      (await api.post<PayrollAssignmentOut>(`/employees/${employeeId}/payroll-schemes`, body)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: assignmentsKey(employeeId) }),
  })
}

export function useUnassign(employeeId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (assignmentId: number) => { await api.delete(`/employees/${employeeId}/payroll-schemes/${assignmentId}`) },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: assignmentsKey(employeeId) }),
  })
}
