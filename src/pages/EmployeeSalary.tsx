import { useState, useEffect, useId } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import LoadingSpinner from '../components/LoadingSpinner'
import { useTranslation } from '../hooks/useTranslation'
import { useAuthStore } from '../store/authStore'
import { useMyPermissions } from '../hooks/useMyPermissions'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import { formatCurrency } from '../utils/currency'
import SalaryAdjustmentModal from '../components/SalaryAdjustmentModal'
import SalaryPaymentModal from '../components/SalaryPaymentModal'
import EditEmployeeSalaryModal from '../components/EditEmployeeSalaryModal'
import { LuArrowLeft, LuCircleAlert, LuCircleCheck, LuCircleX, LuPencil, LuPlus, LuTrash2 } from 'react-icons/lu'
import { dayEnd, dayStart } from '../utils/dates'
import FormError from '../components/FormError'
import { apiErrorMessage } from '../api/errors'
import Button from '../ui/Button'
import Tabs from '../ui/Tabs'
import StatusBadge from '../ui/StatusBadge'
import { paymentMethodTone, salaryPaymentTone, salaryStatusTone } from '../utils/statusPill'
import type { PayrollRuleApplied, PayrollWarnings } from '../api/types'
import PayrollSchemeCard from '../components/PayrollSchemeCard'
import SalaryStatement from '../components/SalaryStatement'
import PendingPaymentActions from '../components/PendingPaymentActions'

interface SalaryAdjustment {
  id: number
  // materials, tips (F1.1) and product sales (R1) are lines the calculation writes itself and replaces on every recount
  type: 'bonus' | 'penalty' | 'overtime' | 'allowance' | 'deduction' | 'materials' | 'tips' | 'product_sales'
  amount: number
  description?: string
  created_at: string
  created_by?: { id: number; full_name: string }
}

interface SalaryPayment {
  id: number
  amount: number
  payment_date: string
  payment_method: 'cash' | 'card' | 'transfer' | 'other'
  status: 'completed' | 'pending' | 'failed' | 'reversed'
  notes?: string
  created_at: string
  created_by?: { id: number; full_name: string }
}

interface SalaryCalculation {
  id: number
  // F3a / F4
  currency?: string | null
  status?: 'draft' | 'accrued'
  accrued_at?: string | null
  employee_id: number
  period_start: string
  period_end: string
  total_visits: number
  completed_visits: number
  cancelled_visits: number
  total_revenue: number
  commission_percentage: number
  commission_amount: number
  base_salary: number
  total_salary: number
  adjustments_total: number
  total_with_adjustments: number
  paid_amount: number
  payment_status: 'unpaid' | 'partial' | 'paid'
  is_paid: boolean
  paid_at: string | null
  notes: string | null
  calculated_at: string
  calculated_by_id?: number
  adjustments?: SalaryAdjustment[]
  payments?: SalaryPayment[]
  warnings?: PayrollWarnings
  rule_applied?: PayrollRuleApplied | null
}

const AUTO_ADJUSTMENTS = new Set(['materials', 'tips', 'product_sales'])
const WARNINGS = ['payment_missing', 'payment_review', 'materials_currency', 'sales_currency'] as const

export default function EmployeeSalary() {
  const fid = useId()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const currency = useBusinessCurrency()

  const employeeId = id ? parseInt(id, 10) : null
  const [activeTab, setActiveTab] = useState<'current' | 'adjustments' | 'payments' | 'history'>('current')
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showEditSalaryModal, setShowEditSalaryModal] = useState(false)
  const [selectedSalaryId, setSelectedSalaryId] = useState<number | null>(null)
  const [showCalculateForm, setShowCalculateForm] = useState(false)
  const [periodStart, setPeriodStart] = useState<string>('')
  const [periodEnd, setPeriodEnd] = useState<string>('')
  const [calculateNotes, setCalculateNotes] = useState<string>('')
  const [calculateError, setCalculateError] = useState('')

  const isOwner = user?.role === 'admin' || user?.role === 'business_owner'
  // W51: a staff member whose role opens "payroll" reads (view) or pays (edit) the others' salaries
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const permissions = useMyPermissions(user?.id, isStaff).data
  const payrollLevel = isStaff && permissions?.role ? (permissions.sections.payroll ?? 'none') : 'none'
  const canManageSalaries = isOwner || payrollLevel === 'view' || payrollLevel === 'edit'

  const { data: employee, isLoading: isLoadingEmployee } = useQuery({
    queryKey: ['employee', employeeId],
    queryFn: async () => {
      if (!employeeId) throw new Error('Employee ID is required')
      const { data } = await api.get(`/employees/${employeeId}`)
      return data
    },
    enabled: !!employeeId && canManageSalaries,
  })
  // nobody changes their own pay, whatever their role says
  const canPay = isOwner || (payrollLevel === 'edit' && !!employee && employee.employee_user_id !== user?.id)

  const { data: currentSalary, isLoading: isLoadingCurrent, refetch: refetchCurrentSalary } = useQuery<SalaryCalculation | null>({
    queryKey: ['employee-salary-current', employeeId],
    queryFn: async () => {
      if (!employeeId) throw new Error('Employee ID is required')
      const { data } = await api.get(`/employees/${employeeId}/salary/current`)
      return data
    },
    enabled: !!employeeId && canManageSalaries,
    retry: false,
  })

  const { data: salaryHistory, isLoading: isLoadingHistory, refetch: refetchHistory } = useQuery<SalaryCalculation[]>({
    queryKey: ['employee-salary-history', employeeId],
    queryFn: async () => {
      if (!employeeId) throw new Error('Employee ID is required')
      const { data } = await api.get(`/employees/${employeeId}/salary/history`, {
        params: { limit: 20 },
      })
      return Array.isArray(data) ? data : []
    },
    enabled: !!employeeId && canManageSalaries,
  })

  useEffect(() => {
    if (currentSalary && currentSalary.payment_status === 'paid' && !selectedSalaryId && activeTab === 'payments') {
      setSelectedSalaryId(currentSalary.id)
    }
  }, [currentSalary, activeTab, selectedSalaryId])

  const { data: selectedSalary, refetch: refetchSelectedSalary } = useQuery<SalaryCalculation>({
    queryKey: ['employee-salary-detail', employeeId, selectedSalaryId],
    queryFn: async () => {
      if (!employeeId || !selectedSalaryId) throw new Error('IDs required')
      const { data } = await api.get(`/employees/${employeeId}/salary/${selectedSalaryId}`)
      return data
    },
    enabled: !!employeeId && !!selectedSalaryId && canManageSalaries,
  })

  const calculateSalaryMutation = useMutation({
    mutationFn: async (data: { period_start: string; period_end: string; notes?: string }) => {
      const { data: result } = await api.post(
        `/employees/${employeeId}/salary/calculate`,
        {
          period_start: dayStart(data.period_start),
          period_end: dayEnd(data.period_end),
          notes: data.notes || undefined,
        }
      )
      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee-salary-current', employeeId] })
      queryClient.invalidateQueries({ queryKey: ['employee-salary-history', employeeId] })
      setShowCalculateForm(false)
      setPeriodStart('')
      setPeriodEnd('')
      setCalculateNotes('')
      setCalculateError('')
    },
    onError: (err) => setCalculateError(apiErrorMessage(err, t('common.error_saving'))),
  })

  // W83: a pending payout was paid, changed or deleted
  const paymentChanged = () => {
    queryClient.invalidateQueries({ queryKey: ['employee-salary-current', employeeId] })
    queryClient.invalidateQueries({ queryKey: ['employee-salary-history', employeeId] })
    queryClient.invalidateQueries({ queryKey: ['expenses'] })
    if (selectedSalaryId) refetchSelectedSalary()
  }

  const deleteAdjustmentMutation = useMutation({
    mutationFn: async (adjustmentId: number) => {
      await api.delete(`/employees/${employeeId}/salary/${selectedSalaryId || currentSalary?.id}/adjustments/${adjustmentId}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee-salary-current', employeeId] })
      queryClient.invalidateQueries({ queryKey: ['employee-salary-history', employeeId] })
      if (selectedSalaryId) {
        refetchSelectedSalary()
      }
    },
  })

  if (!canManageSalaries) {
    return (
      <div className="p-6">
        <div className="bg-[var(--tint-amber)] border border-[color-mix(in_srgb,var(--tint-amber-ink)_30%,transparent)] rounded-lg p-4">
          <p className="text-[var(--tint-amber-ink)]">{t('salary.access_denied')}</p>
        </div>
      </div>
    )
  }

  if (isLoadingEmployee || isLoadingCurrent) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const getAdjustmentTypeColor = (type: string) => {
    switch (type) {
      case 'bonus':
        return 'text-[var(--tint-green-ink)]'
      case 'penalty':
        return 'text-[var(--tint-red-ink)]'
      case 'overtime':
        return 'text-[var(--workspace-accent)]'
      case 'allowance':
        return 'text-[var(--workspace-accent)]'
      case 'deduction':
      case 'materials':
        return 'text-[var(--tint-amber-ink)]'
      case 'tips':
      case 'product_sales':
        return 'text-[var(--tint-green-ink)]'
      default:
        return 'text-gray-600'
    }
  }

  const getPaymentStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <LuCircleCheck className="w-5 h-5 text-[var(--tint-green-ink)]" />
      case 'pending':
        return <LuCircleAlert className="w-5 h-5 text-[var(--tint-amber-ink)]" />
      case 'failed':
        return <LuCircleX className="w-5 h-5 text-[var(--tint-red-ink)]" />
      default:
        return null
    }
  }

  const remainingAmount = currentSalary
    ? currentSalary.total_with_adjustments - currentSalary.paid_amount
    : (selectedSalary ? selectedSalary.total_with_adjustments - selectedSalary.paid_amount : 0)

  return (
    <div>
      <div className="page-toolbar">
        <div>
          <h1 className="page-title">
            {t('employees.salary')}: {employee?.employee_user?.full_name || t('employees.employee')}
          </h1>
          {employee?.position && (
            <p className="page-subtitle">{employee.position}</p>
          )}
          {employee && (
            <div className="mt-1 text-sm text-[var(--workspace-muted)]">
              <span>{t('employees.base_salary')}: {formatCurrency(employee.base_salary || 0, currency)}</span>
              {' | '}
              <span>{t('employees.commission')}: {employee.commission_percentage || 0}%</span>
            </div>
          )}
        </div>
        <div className="page-actions">
          {employee && isOwner && (
            <Button onClick={() => setShowEditSalaryModal(true)} title={t('employees.edit_salary')}>
              <LuPencil className="h-4 w-4" aria-hidden="true" />
              {t('employees.edit_salary')}
            </Button>
          )}
          <Button variant="secondary" onClick={() => navigate('/app/employees')}>
            <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('employees.title')}
          </Button>
        </div>
      </div>

      <Tabs
        tabs={(['current', 'adjustments', 'payments', 'history'] as const).map((id) => ({ id, label: t(`salary.tabs.${id}`) }))}
        value={activeTab}
        onChange={setActiveTab}
        label={t('employees.salary')}
      />

      {}
      {activeTab === 'current' && (
        <>
          {(user?.role === 'business_owner' || (isStaff && canPay)) && employeeId ? (
            <div className="mb-6"><PayrollSchemeCard employeeId={employeeId} /></div>
          ) : null}
          {currentSalary ? (
            <div className="space-y-6">
              {}
              <div className="ui-card rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">{t('salary.currentCalculation')}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('salary.period')}</p>
                    <p className="text-lg font-medium">
                      {new Date(currentSalary.period_start).toLocaleDateString()} -{' '}
                      {new Date(currentSalary.period_end).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('salary.totalVisits')}</p>
                    <p className="text-lg font-medium">{currentSalary.total_visits}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('salary.completed')}</p>
                    <p className="text-lg font-medium">{currentSalary.completed_visits}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('salary.totalRevenue')}</p>
                    <p className="text-lg font-medium">
                      {formatCurrency(currentSalary.total_revenue, currency)}
                    </p>
                  </div>
                </div>

                {WARNINGS.some((kind) => currentSalary.warnings?.[kind]?.length) && (
                  <div role="status" className="mb-4 space-y-1 rounded-md border border-[var(--tint-amber-ink)] p-3 text-sm text-[var(--tint-amber-ink)]">
                    {WARNINGS.map((kind) => {
                      const ids = currentSalary.warnings?.[kind] ?? []
                      return ids.length ? (
                        <p key={kind}>
                          {t(`salary.warning_${kind}`)}: {ids.map((visitId) => `#${visitId}`).join(', ')}
                        </p>
                      ) : null
                    })}
                  </div>
                )}

                <div className="border-t border-gray-200 pt-4 mt-4 dark:border-gray-700">

                  <SalaryStatement salary={currentSalary} manager={canPay} onChanged={() => { refetchCurrentSalary(); refetchHistory() }} />

                </div>

                <div className="border-t border-gray-200 pt-4 mt-4 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 mb-3 dark:text-gray-100">{t('salary.breakdown')}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">{t('salary.base')}</span>
                      <span className="font-medium">{formatCurrency(currentSalary.base_salary, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        {t('salary.commission')} ({currentSalary.commission_percentage}%)
                      </span>
                      <span className="font-medium">
                        {formatCurrency(currentSalary.commission_amount, currency)}
                      </span>
                    </div>
                    {currentSalary.rule_applied && (
                      <p className="text-xs text-[var(--workspace-muted)]">
                        {t('payroll.rule_applied')}: {currentSalary.rule_applied.rule_name}
                        {currentSalary.rule_applied.step != null
                          ? ` (${t('payroll.criterion_met')} ${currentSalary.rule_applied.step + 1})` : ''}
                      </p>
                    )}
                    {currentSalary.adjustments_total !== 0 && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">{t('salary.bonuses')}</span>
                          <span className={`font-medium ${currentSalary.adjustments_total > 0 ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-red-ink)]'}`}>
                            {currentSalary.adjustments_total > 0 ? '+' : ''}
                            {formatCurrency(currentSalary.adjustments_total, currency)}
                          </span>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between border-t border-gray-200 pt-2 mt-2 dark:border-gray-700">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">{t('salary.total')}</span>
                      <span className="font-bold text-lg">
                        {formatCurrency(currentSalary.total_with_adjustments, currency)}
                      </span>
                    </div>
                    {currentSalary.paid_amount > 0 && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">{t('salary.paid')}</span>
                          <span className="font-medium text-[var(--tint-red-ink)]">
                            -{formatCurrency(currentSalary.paid_amount, currency)}
                          </span>
                        </div>
                        <div className="flex justify-between border-t border-gray-200 pt-2 mt-2 dark:border-gray-700">
                          <span className="font-semibold text-gray-900 dark:text-gray-100">{t('salary.remaining')}</span>
                          <span className="font-bold text-lg text-[var(--tint-green-ink)]">
                            {formatCurrency(remainingAmount, currency)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <StatusBadge tone={salaryStatusTone(currentSalary.payment_status)} className="px-3 py-1 text-sm">
                        {t(`salary.status.${currentSalary.payment_status}`)}
                      </StatusBadge>
                    </div>
                    {canPay && <div className="flex gap-2">
                      <Button
                        onClick={() => {
                          setSelectedSalaryId(currentSalary.id)
                          setShowAdjustmentModal(true)
                        }}
                      >
                        <LuPlus className="w-4 h-4" />
                        {t('salary.addAdjustment')}
                      </Button>
                      {remainingAmount > 0 && (
                        <Button
                          variant="primary"
                          onClick={() => {
                            setSelectedSalaryId(currentSalary.id)
                            setShowPaymentModal(true)
                          }}
                        >
                          <LuPlus className="w-4 h-4" />
                          {t('salary.recordPayment')}
                        </Button>
                      )}
                    </div>}
                  </div>
                  {currentSalary.notes && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t('salary.notes')}</p>
                      <p className="text-gray-800 dark:text-gray-200">{currentSalary.notes}</p>
                    </div>
                  )}
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    {t('salary.calculatedAt')}: {new Date(currentSalary.calculated_at).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="ui-card rounded-lg p-6">
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4 dark:text-gray-400">{t('salary.noUnpaidSalary')}</p>
                {!canPay ? null : !showCalculateForm ? (
                  <Button
                    onClick={() => setShowCalculateForm(true)}
                  >
                    {t('salary.calculate_salary')}
                  </Button>
                ) : (
                  <div className="max-w-md mx-auto mt-4 space-y-4">
                    {calculateError && <div role="alert"><FormError message={calculateError} /></div>}
                    <div>
                      <label htmlFor={`${fid}-periodStart`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                        {t('salary.periodStart')}
                      </label>
                      <input id={`${fid}-periodStart`}
                        type="date"
                        value={periodStart}
                        onChange={(e) => setPeriodStart(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-periodEnd`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                        {t('salary.periodEnd')}
                      </label>
                      <input id={`${fid}-periodEnd`}
                        type="date"
                        value={periodEnd}
                        onChange={(e) => setPeriodEnd(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-notes`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                        {t('salary.notes')}
                      </label>
                      <textarea id={`${fid}-notes`}
                        value={calculateNotes}
                        onChange={(e) => setCalculateNotes(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
                        rows={3}
                      />
                    </div>
                    <div className="flex gap-3 justify-end">
                      <button
                        onClick={() => {
                          setShowCalculateForm(false)
                          setPeriodStart('')
                          setPeriodEnd('')
                          setCalculateNotes('')
                        }}
                        className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-900"
                      >
                        {t('common.cancel')}
                      </button>
                      <Button
                        onClick={() => {
                          setCalculateError('')
                          if (!periodStart || !periodEnd) {
                            setCalculateError(t('salary.fillPeriod'))
                            return
                          }
                          calculateSalaryMutation.mutate({
                            period_start: periodStart,
                            period_end: periodEnd,
                            notes: calculateNotes,
                          })
                        }}
                        disabled={calculateSalaryMutation.isPending}
                      >
                        {calculateSalaryMutation.isPending
                          ? t('common.loading')
                          : t('salary.calculate_salary')}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {}
      {activeTab === 'adjustments' && (
        <div className="ui-card rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">{t('salary.adjustments')}</h2>
            {}
            {!currentSalary && salaryHistory && salaryHistory.length > 0 && (
              <div className="flex gap-2 items-center">
                <select
                  aria-label={t('salary.selectSalary')}
                  value={selectedSalaryId || ''}
                  onChange={(e) => {
                    const id = e.target.value ? parseInt(e.target.value, 10) : null
                    setSelectedSalaryId(id)
                  }}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
                >
                  <option value="">{t('salary.selectSalary')}</option>
                  {salaryHistory.map((sal) => (
                    <option key={sal.id} value={sal.id}>
                      {new Date(sal.period_start).toLocaleDateString()} - {new Date(sal.period_end).toLocaleDateString()} 
                      {' '}({formatCurrency(sal.total_with_adjustments, currency)})
                    </option>
                  ))}
                </select>
              </div>
            )}
            {canPay && (currentSalary || selectedSalary) && (
              <Button
                onClick={() => {
                  const salaryId = currentSalary?.id || selectedSalary?.id
                  if (salaryId) {
                    setSelectedSalaryId(salaryId)
                    setShowAdjustmentModal(true)
                  }
                }}
              >
                <LuPlus className="w-4 h-4" />
                {t('salary.addAdjustment')}
              </Button>
            )}
          </div>

          {(() => {
            const salaryToShow = currentSalary || selectedSalary
            if (!salaryToShow) {
              return (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  {!currentSalary && (!salaryHistory || salaryHistory.length === 0)
                    ? t('salary.noUnpaidSalary')
                    : t('salary.selectSalary')}
                </div>
              )
            }
            return salaryToShow.adjustments && salaryToShow.adjustments.length > 0 ? (
            <div className="space-y-3">
              {salaryToShow.adjustments!.map((adj) => (
                <div
                  key={adj.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg dark:border-gray-700"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className={`font-medium ${getAdjustmentTypeColor(adj.type)}`}>
                        {t(`salary.${adj.type}`)}
                      </span>
                      <span className={`font-semibold ${adj.amount >= 0 ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-red-ink)]'}`}>
                        {adj.amount >= 0 ? '+' : ''}
                        {formatCurrency(adj.amount, currency)}
                      </span>
                    </div>
                    {/* the automatic lines carry an English service note - the type label says it all */}
                    {adj.description && !AUTO_ADJUSTMENTS.has(adj.type) && (
                      <p className="text-sm text-gray-600 mt-1 dark:text-gray-400">{adj.description}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">
                      {new Date(adj.created_at).toLocaleString()}
                    </p>
                  </div>
                  {canPay && !AUTO_ADJUSTMENTS.has(adj.type) && <button
                    onClick={() => {
                      if (confirm(t('salary.deleteAdjustmentConfirm'))) {
                        deleteAdjustmentMutation.mutate(adj.id)
                      }
                    }}
                    className="text-[var(--tint-red-ink)] hover:text-[var(--tint-red-ink)] p-2"
                    disabled={deleteAdjustmentMutation.isPending}
                    aria-label={t('common.delete')}
                    title={t('common.delete')}
                  >
                    <LuTrash2 className="w-5 h-5" />
                  </button>}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              {t('salary.noAdjustments')}
            </div>
          )
          })()}
        </div>
      )}

      {}
      {activeTab === 'payments' && (
        <div className="ui-card rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold dark:text-white">{t('salary.payments')}</h2>
            {}
            {(!currentSalary || (currentSalary && currentSalary.payment_status === 'paid')) && salaryHistory && salaryHistory.length > 0 && (
              <div className="flex gap-2 items-center">
                <select
                  aria-label={t('salary.selectSalary')}
                  value={selectedSalaryId || ''}
                  onChange={(e) => {
                    const id = e.target.value ? parseInt(e.target.value, 10) : null
                    setSelectedSalaryId(id)
                  }}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="">{t('salary.selectSalary')}</option>
                  {salaryHistory.map((sal) => (
                    <option key={sal.id} value={sal.id}>
                      {new Date(sal.period_start).toLocaleDateString()} - {new Date(sal.period_end).toLocaleDateString()} 
                      {' '}({formatCurrency(sal.total_with_adjustments, currency)})
                    </option>
                  ))}
                </select>
              </div>
            )}
            {(() => {
              const salaryToShow = currentSalary || selectedSalary
              if (!salaryToShow) return null
              const remAmount = salaryToShow.total_with_adjustments - salaryToShow.paid_amount
              if (canPay && remAmount > 0) {
                return (
                  <Button
                    variant="primary"
                    onClick={() => {
                      setSelectedSalaryId(salaryToShow.id)
                      setShowPaymentModal(true)
                    }}
                  >
                    <LuPlus className="w-4 h-4" />
                    {t('salary.recordPayment')}
                  </Button>
                )
              }
              return null
            })()}
          </div>

          {(() => {
            let salaryToShow = currentSalary || selectedSalary
            if (currentSalary && currentSalary.payment_status === 'paid' && !selectedSalaryId) {
              salaryToShow = currentSalary
            }
            
            if (!salaryToShow) {
              return (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  {!currentSalary && (!salaryHistory || salaryHistory.length === 0)
                    ? t('salary.noUnpaidSalary')
                    : t('salary.selectSalary')}
                </div>
              )
            }
            return salaryToShow.payments && salaryToShow.payments.length > 0 ? (
            <div className="space-y-3">
              {salaryToShow.payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg dark:border-gray-700"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      {getPaymentStatusIcon(payment.status)}
                      <span className="font-semibold text-lg dark:text-white">{formatCurrency(payment.amount, currency)}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(payment.payment_date).toLocaleDateString('ru-RU', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      <StatusBadge tone={paymentMethodTone(payment.payment_method)}>
                        {t(`salary.paymentMethod.${payment.payment_method}`)}
                      </StatusBadge>
                    </div>
                    {payment.notes && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{payment.notes}</p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {t('salary.status')}:
                      </span>
                      <StatusBadge tone={salaryPaymentTone(payment.status)} className="px-2">
                        {t(`salary.status.${payment.status}`)}
                      </StatusBadge>
                    </div>
                    <PendingPaymentActions
                      employeeId={salaryToShow.employee_id}
                      salaryId={salaryToShow.id}
                      payment={payment}
                      onChanged={paymentChanged}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              {t('salary.noPayments')}
            </div>
          )
          })()}
        </div>
      )}

      {}
      {activeTab === 'history' && (
        <div className="ui-card rounded-lg overflow-hidden">
          {isLoadingHistory ? (
            <div className="p-8 text-center">
              <LoadingSpinner />
            </div>
          ) : salaryHistory && salaryHistory.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase dark:text-gray-400">
                      {t('salary.period')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase dark:text-gray-400">
                      {t('salary.total')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase dark:text-gray-400">
                      {t('salary.paid')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase dark:text-gray-400">
                      {t('salary.status')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase dark:text-gray-400">
                      {t('common.actions')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                  {salaryHistory.map((salary) => (
                    <tr key={salary.id} className="hover:bg-gray-50 dark:hover:bg-gray-900">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                        {new Date(salary.period_start).toLocaleDateString()} -{' '}
                        {new Date(salary.period_end).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {formatCurrency(salary.total_with_adjustments, currency)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {formatCurrency(salary.paid_amount, currency)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge tone={salaryStatusTone(salary.payment_status)}>
                          {t(`salary.status.${salary.payment_status}`)}
                        </StatusBadge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => {
                            setSelectedSalaryId(salary.id)
                            setActiveTab('current')
                          }}
                          className="text-[var(--workspace-accent)] hover:text-[var(--workspace-accent-hover)]"
                        >
                          {t('common.view')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              {t('salary.noHistory')}
            </div>
          )}
        </div>
      )}

      {}
      {showAdjustmentModal && selectedSalaryId && (
        <SalaryAdjustmentModal
          isOpen={showAdjustmentModal}
          onClose={() => {
            setShowAdjustmentModal(false)
            if (selectedSalaryId && !currentSalary) {
              refetchSelectedSalary()
            }
            if (!currentSalary) {
              setSelectedSalaryId(null)
            }
          }}
          employeeId={employeeId!}
          salaryId={selectedSalaryId}
        />
      )}

      {showPaymentModal && selectedSalaryId && (() => {
        const salaryForPayment = currentSalary || selectedSalary
        const remAmount = salaryForPayment ? salaryForPayment.total_with_adjustments - salaryForPayment.paid_amount : 0
        return (
          <SalaryPaymentModal
            isOpen={showPaymentModal}
            onClose={() => {
              setShowPaymentModal(false)
              queryClient.invalidateQueries({ queryKey: ['employee-salary-current', employeeId] })
              queryClient.invalidateQueries({ queryKey: ['employee-salary-detail', employeeId, selectedSalaryId] })
              queryClient.invalidateQueries({ queryKey: ['employee-salary-history', employeeId] })
              refetchHistory()
              if (currentSalary) {
                refetchCurrentSalary()
              }
              if (selectedSalaryId) {
                refetchSelectedSalary()
              }
              if (currentSalary && currentSalary.payment_status === 'paid') {
                setActiveTab('payments')
              }
            }}
            employeeId={employeeId!}
            salaryId={selectedSalaryId}
            remainingAmount={remAmount}
          />
        )
      })()}

      {showEditSalaryModal && employee && (
        <EditEmployeeSalaryModal
          isOpen={showEditSalaryModal}
          onClose={() => setShowEditSalaryModal(false)}
          employeeId={employee.id}
          currentBaseSalary={employee.base_salary || 0}
          currentCommissionPercentage={employee.commission_percentage || 0}
        />
      )}
    </div>
  )
}
