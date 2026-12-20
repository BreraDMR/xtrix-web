import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import type { PayrollSettingsIn, PayrollSettingsOut } from '../api/types'

export const PAYROLL_SETTINGS_KEY = ['payroll-settings']

// The salon's payroll settings (F1.1): materials off the pay, tips on visits and the master's part of them.
export function usePayrollSettings(enabled = true) {
  return useQuery<PayrollSettingsOut>({
    queryKey: PAYROLL_SETTINGS_KEY,
    queryFn: async () => (await api.get<PayrollSettingsOut>('/businesses/me/payroll-settings')).data,
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

export function useUpdatePayrollSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    // only the fields sent change
    mutationFn: async (changes: PayrollSettingsIn) =>
      (await api.put<PayrollSettingsOut>('/businesses/me/payroll-settings', changes)).data,
    onSuccess: (data) => queryClient.setQueryData(PAYROLL_SETTINGS_KEY, data),
  })
}
