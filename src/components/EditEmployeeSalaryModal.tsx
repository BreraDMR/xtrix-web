import { useState, useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import { useTranslation } from '../hooks/useTranslation'
import { LuX } from 'react-icons/lu'
import FormError from './FormError'
import { apiErrorMessage } from '../api/errors'
import Button from '../ui/Button'

interface EditEmployeeSalaryModalProps {
  isOpen: boolean
  onClose: () => void
  employeeId: number
  currentBaseSalary?: number
  currentCommissionPercentage?: number
}

export default function EditEmployeeSalaryModal({
  isOpen,
  onClose,
  employeeId,
  currentBaseSalary = 0,
  currentCommissionPercentage = 0,
}: EditEmployeeSalaryModalProps) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [baseSalary, setBaseSalary] = useState<string>(currentBaseSalary.toString())
  const [commissionPercentage, setCommissionPercentage] = useState<string>(currentCommissionPercentage.toString())
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setBaseSalary(currentBaseSalary.toString())
      setCommissionPercentage(currentCommissionPercentage.toString())
      setError('')
    }
  }, [isOpen, currentBaseSalary, currentCommissionPercentage])

  const updateMutation = useMutation({
    mutationFn: async (data: { base_salary?: number; commission_percentage?: number }) => {
      const { data: response } = await api.put(`/employees/${employeeId}`, data)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee', employeeId] })
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      onClose()
    },
    onError: (err) => setError(apiErrorMessage(err, t('common.error_saving'))),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const baseSalaryNum = parseFloat(baseSalary) || 0
    const commissionNum = parseFloat(commissionPercentage) || 0
    setError('')

    if (commissionNum < 0 || commissionNum > 100) {
      setError(t('employees.commission_invalid_range'))
      return
    }

    if (baseSalaryNum < 0) {
      setError(t('employees.base_salary_invalid'))
      return
    }

    updateMutation.mutate({
      base_salary: baseSalaryNum,
      commission_percentage: commissionNum,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="ui-card rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t('employees.edit_salary')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            title={t('common.close')}
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <LuX className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div role="alert"><FormError message={error} /></div>}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              {t('employees.base_salary')} *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={baseSalary}
              onChange={(e) => setBaseSalary(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              {t('employees.commission')} (%) *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="100"
              value={commissionPercentage}
              onChange={(e) => setCommissionPercentage(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="0.00"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              {t('common.cancel')}
            </button>
            <Button
              type="submit"
              disabled={updateMutation.isPending}
              className="flex-1"
            >
              {updateMutation.isPending ? (t('common.saving')) : (t('common.save'))}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
