import { useState, FormEvent, useEffect, useId } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from '../hooks/useTranslation'
import { useMyPermissions } from '../hooks/useMyPermissions'
import { useAuthStore } from '../store/authStore'
import api from '../api/client'
import { apiErrorStatus } from '../api/errors'
import LoadingSpinner from '../components/LoadingSpinner'
import Tabs from '../ui/Tabs'
import { formatDays } from '../utils/plural'
import LoyaltyAnalytics from './LoyaltyAnalytics'
import PromoCodesCard from '../components/loyalty/PromoCodesCard'
import GiftOffers from '../components/loyalty/GiftOffers'
import { showDay } from '../utils/dates'
import FormError from '../components/FormError'
import { apiErrorMessage, validationMessage } from '../api/errors'
import type { TranslationKey } from '../i18n/translations'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

type TabType = 'program' | 'levels' | 'promotions' | 'promo' | 'transactions' | 'analytics' | 'gifts'

interface LoyaltyProgram {
  id: number
  business_id: number
  program_type: 'points' | 'cashback' | 'hybrid'
  points_per_currency: number
  points_name?: string
  currency_per_point?: number
  cashback_percent?: number
  use_levels: boolean
  points_expiry_days?: number
  birthday_bonus_enabled: boolean
  birthday_bonus_points?: number
  birthday_bonus_percent?: number
  max_bonus_payment_percent?: number
  referral_cashback?: number | null
  is_active: boolean
  created_at: string
}

interface LoyaltyLevel {
  id: number
  program_id: number
  name: string
  level_number: number
  min_spending: number
  points_multiplier?: number
  cashback_multiplier?: number
  benefits?: string
  color?: string
  created_at: string
}

interface LoyaltyPromotion {
  id: number
  program_id: number
  name: string
  description?: string
  promotion_type: 'double_points' | 'extra_cashback' | 'bonus_points' | 'discount'
  bonus_points?: number
  discount_percent?: number
  points_multiplier?: number
  cashback_percent?: number
  start_date: string
  end_date: string
  min_amount?: number
  client_id?: number
  service_ids?: string
  is_active: boolean
  created_at: string
}

interface LoyaltyTransaction {
  id: number
  client_id: number
  business_id: number
  transaction_type: 'earned' | 'spent' | 'birthday' | 'level_up'
  points_amount: number
  cashback_amount?: number
  program_id: number
  visit_id?: number
  promotion_id?: number
  level_id?: number
  description?: string
  expiry_date?: string
  created_at: string
}

function TransactionsList({ clientId, transactionType }: { clientId: number; transactionType: string | null }) {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const perPage = 20

  const { data: transactionsResponse, isLoading } = useQuery({
    queryKey: ['loyalty-transactions', clientId, transactionType, page],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (transactionType) params.append('transaction_type', transactionType)
      params.append('page', page.toString())
      params.append('per_page', perPage.toString())
      const { data } = await api.get(`/loyalty/transactions/${clientId}?${params.toString()}`)
      return data
    },
  })

  const transactions: LoyaltyTransaction[] = transactionsResponse?.items || []
  const pages = transactionsResponse?.pages || 1

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (transactions.length === 0) {
    return <p className="text-gray-600 dark:text-gray-400">{t('loyalty.no_transactions')}</p>
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">
                {t('loyalty.transaction_type')}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">
                {t('loyalty.points')}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">
                {t('loyalty.cashback')}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                  {t(`loyalty.transaction_${transaction.transaction_type}`)}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${transaction.points_amount >= 0 ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-red-ink)]'}`}>
                  {transaction.points_amount > 0 ? '+' : ''}{transaction.points_amount.toFixed(2)}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${transaction.cashback_amount && transaction.cashback_amount >= 0 ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-red-ink)]'}`}>
                  {transaction.cashback_amount !== null && transaction.cashback_amount !== undefined
                    ? `${transaction.cashback_amount >= 0 ? '+' : ''}${transaction.cashback_amount.toFixed(2)}`
                    : '-'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">
                  {transaction.description || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {new Date(transaction.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {}
      {pages > 1 && (
        <div className="mt-4 flex justify-between items-center">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Page {page} of {pages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(pages, p + 1))}
            disabled={page >= pages}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

// Same limits as the API (app/schemas/loyalty.py), checked before sending so the owner sees
// which field is off right in the form instead of a rejected save.
const PROGRAM_LIMITS: [keyof LoyaltyProgram, TranslationKey, number, number][] = [
  ['points_per_currency', 'loyalty.points_per_currency', 0, 1_000_000],
  ['currency_per_point', 'loyalty.currency_per_point', 0, 100_000_000],
  ['cashback_percent', 'loyalty.cashback_percent', 0, 100],
  ['points_expiry_days', 'loyalty.points_expiry_days', 1, 36_500],
  ['birthday_bonus_points', 'loyalty.birthday_bonus_points', 0, 1_000_000],
  ['max_bonus_payment_percent', 'loyalty.max_bonus_payment_percent', 0, 100],
  ['referral_cashback', 'loyalty.referral_cashback', 0, 100_000_000],
]

function programLimitError(data: Partial<LoyaltyProgram>, t: (key: TranslationKey) => string): string {
  const say = (code: string, params?: Record<string, unknown>) => validationMessage({ field: '', message: '', code, params })
  for (const [field, label, min, max] of PROGRAM_LIMITS) {
    const value = data[field]
    if (typeof value !== 'number') continue
    if (Number.isNaN(value)) return `${t(label)}: ${say('float_parsing')}`
    if (value < min) return `${t(label)}: ${say('greater_than_equal', { ge: min })}`
    if (value > max) return `${t(label)}: ${say('less_than_equal', { le: max })}`
  }
  return ''
}

export default function Loyalty() {
  const fid = useId()
  const { t, locale } = useTranslation()
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState<TabType>('program')

  const isAdmin = user?.role === 'admin' || user?.role === 'business_owner'
  // W57: a role whose "campaigns" section is open keeps the program and the promo codes - loyalty is money, so only
  // with the money section open too (the api asks for both)
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const { data: myPermissions } = useMyPermissions(user?.id, isStaff)
  const byRole = (level: 'view' | 'edit') => isStaff && !!myPermissions?.role
    && (myPermissions.sections.money ?? 'none') !== 'none'
    && (level === 'view' ? (myPermissions.sections.campaigns ?? 'none') !== 'none' : myPermissions.sections.campaigns === 'edit')
  const canKeep = isAdmin || byRole('edit')
  const seesCodes = isAdmin || byRole('view')
  // W58: the gift offers follow "settings" (like the service catalogue); the sold certificates are money
  const staffSection = (section: 'settings' | 'money') =>
    isStaff && myPermissions?.role ? (myPermissions.sections[section] ?? 'none') : 'none'
  const seesOffers = isAdmin || staffSection('settings') !== 'none'
  const keepsOffers = isAdmin || staffSection('settings') === 'edit'
  const seesCertificates = isAdmin || staffSection('money') !== 'none'

  const tabs: { id: TabType; label: string }[] = [
    { id: 'program', label: t('loyalty.program_settings') },
    { id: 'levels', label: t('loyalty.levels') },
    { id: 'promotions', label: t('loyalty.promotions') },
    ...(seesCodes ? [{ id: 'promo' as TabType, label: t('loyalty.promoCodes') }] : []),
    { id: 'transactions', label: t('loyalty.transactions') },
    { id: 'analytics', label: t('analytics.title') },
    ...(seesOffers ? [{ id: 'gifts' as TabType, label: t('gift.tab') }] : []),
  ]

  const { data: program, isLoading: isLoadingProgram } = useQuery({
    queryKey: ['loyalty-program'],
    queryFn: async () => {
      try {
        const { data } = await api.get('/loyalty/program')
        return data
      } catch (error) {
        if (apiErrorStatus(error) === 404) {
          return null
        }
        throw error
      }
    },
    enabled: activeTab === 'program',
  })

  const { data: levels = [], isLoading: isLoadingLevels } = useQuery({
    queryKey: ['loyalty-levels'],
    queryFn: async () => {
      const { data } = await api.get('/loyalty/levels')
      return data
    },
    enabled: activeTab === 'levels' && !!program,
  })

  const { data: promotions = [], isLoading: isLoadingPromotions } = useQuery({
    queryKey: ['loyalty-promotions'],
    queryFn: async () => {
      const { data } = await api.get('/loyalty/promotions')
      return data
    },
    enabled: activeTab === 'promotions' && !!program,
  })

  const programMutation = useMutation({
    mutationFn: async (programData: Partial<LoyaltyProgram>) => {
      if (program) {
        const { data } = await api.put('/loyalty/program', programData)
        return data
      } else {
        const { data } = await api.post('/loyalty/program', programData)
        return data
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-program'] })
    },
  })

  const deleteProgramMutation = useMutation({
    mutationFn: async () => {
      await api.delete('/loyalty/program')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-program'] })
    },
  })

  const createLevelMutation = useMutation({
    mutationFn: async (levelData: Partial<LoyaltyLevel>) => {
      const { data } = await api.post('/loyalty/levels', levelData)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-levels'] })
    },
  })

  const updateLevelMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<LoyaltyLevel> }) => {
      const { data: result } = await api.put(`/loyalty/levels/${id}`, data)
      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-levels'] })
    },
  })

  const deleteLevelMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/loyalty/levels/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-levels'] })
    },
  })

  const createPromotionMutation = useMutation({
    mutationFn: async (promotionData: Partial<LoyaltyPromotion>) => {
      const { data } = await api.post('/loyalty/promotions', promotionData)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-promotions'] })
    },
  })

  const updatePromotionMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<LoyaltyPromotion> }) => {
      const { data: result } = await api.put(`/loyalty/promotions/${id}`, data)
      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-promotions'] })
    },
  })

  const deletePromotionMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/loyalty/promotions/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyalty-promotions'] })
    },
  })

  const [showProgramForm, setShowProgramForm] = useState(false)
  const [programError, setProgramError] = useState('')
  const [promotionError, setPromotionError] = useState('')
  const [showLevelForm, setShowLevelForm] = useState(false)
  const [showPromotionForm, setShowPromotionForm] = useState(false)
  const [editingLevel, setEditingLevel] = useState<LoyaltyLevel | null>(null)
  const [editingPromotion, setEditingPromotion] = useState<LoyaltyPromotion | null>(null)
  const [promotionType, setPromotionType] = useState<string>('double_points')
  
  const [selectedClientId, setSelectedClientId] = useState<number | null>(null)
  const [transactionType, setTransactionType] = useState<string | null>(null)
  
  // a fresh form shouldn't show the last attempt's error
  useEffect(() => {
    if (showProgramForm) setProgramError('')
  }, [showProgramForm])

  useEffect(() => {
    if (showPromotionForm) {
      setPromotionError('')
      if (editingPromotion) {
        setPromotionType(editingPromotion.promotion_type)
      } else {
        setPromotionType('double_points')
      }
    }
  }, [showPromotionForm, editingPromotion])

  const handleCreateProgram = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setProgramError('')
    const formData = new FormData(e.currentTarget)
    
    const businessId = user?.business_id
    if (!businessId) {
      setProgramError(t('loyalty.businessRequired'))
      return
    }
    
    const programData: Partial<LoyaltyProgram> = {
      business_id: businessId,
      program_type: formData.get('program_type') as LoyaltyProgram['program_type'],
      points_per_currency: parseFloat(formData.get('points_per_currency') as string),
      points_name: formData.get('points_name') as string || undefined,
      currency_per_point: formData.get('currency_per_point') ? parseFloat(formData.get('currency_per_point') as string) : undefined,
      cashback_percent: formData.get('cashback_percent') ? parseFloat(formData.get('cashback_percent') as string) : undefined,
      use_levels: formData.get('use_levels') === 'on',
      points_expiry_days: formData.get('points_expiry_days') ? parseInt(formData.get('points_expiry_days') as string) : undefined,
      birthday_bonus_enabled: formData.get('birthday_bonus_enabled') === 'on',
      birthday_bonus_points: formData.get('birthday_bonus_points') ? parseFloat(formData.get('birthday_bonus_points') as string) : undefined,
      birthday_bonus_percent: formData.get('birthday_bonus_percent') ? parseFloat(formData.get('birthday_bonus_percent') as string) : undefined,
      max_bonus_payment_percent: formData.get('max_bonus_payment_percent') ? parseFloat(formData.get('max_bonus_payment_percent') as string) : undefined,
      referral_cashback: formData.get('referral_cashback') ? parseFloat(formData.get('referral_cashback') as string) : null,
      is_active: formData.get('is_active') === 'on',
    }
    
    const limitError = programLimitError(programData, t)
    if (limitError) {
      setProgramError(limitError)
      return
    }
    try {
      await programMutation.mutateAsync(programData)
      setShowProgramForm(false)
    } catch (error) {
      setProgramError(apiErrorMessage(error, t('common.error_saving')))
    }
  }

  const handleUpdateProgram = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setProgramError('')
    const formData = new FormData(e.currentTarget)
    const programData: Partial<LoyaltyProgram> = {
      program_type: formData.get('program_type') as LoyaltyProgram['program_type'],
      points_per_currency: parseFloat(formData.get('points_per_currency') as string),
      points_name: formData.get('points_name') as string || undefined,
      currency_per_point: formData.get('currency_per_point') ? parseFloat(formData.get('currency_per_point') as string) : undefined,
      cashback_percent: formData.get('cashback_percent') ? parseFloat(formData.get('cashback_percent') as string) : undefined,
      use_levels: formData.get('use_levels') === 'on',
      points_expiry_days: formData.get('points_expiry_days') ? parseInt(formData.get('points_expiry_days') as string) : undefined,
      birthday_bonus_enabled: formData.get('birthday_bonus_enabled') === 'on',
      birthday_bonus_points: formData.get('birthday_bonus_points') ? parseFloat(formData.get('birthday_bonus_points') as string) : undefined,
      birthday_bonus_percent: formData.get('birthday_bonus_percent') ? parseFloat(formData.get('birthday_bonus_percent') as string) : undefined,
      max_bonus_payment_percent: formData.get('max_bonus_payment_percent') ? parseFloat(formData.get('max_bonus_payment_percent') as string) : undefined,
      referral_cashback: formData.get('referral_cashback') ? parseFloat(formData.get('referral_cashback') as string) : null,
      is_active: formData.get('is_active') === 'on',
    }
    
    const limitError = programLimitError(programData, t)
    if (limitError) {
      setProgramError(limitError)
      return
    }
    try {
      await programMutation.mutateAsync(programData)
      setShowProgramForm(false)
    } catch (error) {
      setProgramError(apiErrorMessage(error, t('common.error_saving')))
    }
  }

  return (
    <div>
      <div className="page-toolbar">
        <div>
          <h1 className="page-title">{t('loyalty.title')}</h1>
          <p className="page-subtitle">{t('loyalty.subtitle')}</p>
        </div>
      </div>

      <Tabs tabs={tabs} value={activeTab} onChange={setActiveTab} label={t('loyalty.title')} />

      {}
      {activeTab === 'program' && (
        <div className="ui-card rounded-lg p-6">
          {isLoadingProgram ? (
            <LoadingSpinner />
          ) : !program ? (
            <div>
              <p className="text-gray-600 mb-4 dark:text-gray-400">{t('loyalty.no_program')}</p>
              {canKeep && (
                <Button
                  onClick={() => setShowProgramForm(true)}
                >
                  {t('loyalty.create_program')}
                </Button>
              )}
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{t('loyalty.program_settings')}</h2>
                  <p className={`text-sm mt-1 ${program.is_active ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-red-ink)]'}`}>
                    {program.is_active ? t('loyalty.is_active') : t('loyalty.program_not_active')}
                  </p>
                </div>
                {canKeep && (
                  <div className="flex gap-2">
                    <Button
                      variant={program.is_active ? 'secondary' : 'primary'}
                      onClick={async () => {
                        await programMutation.mutateAsync({ is_active: !program.is_active })
                      }}
                    >
                      {program.is_active ? t('loyalty.deactivate_program') : t('loyalty.activate_program')}
                    </Button>
                    <Button
                      onClick={() => setShowProgramForm(true)}
                    >
                      {t('loyalty.edit_program')}
                    </Button>
                    <Button
                      variant="danger"
                      onClick={async () => {
                        if (window.confirm(t('loyalty.confirm_delete_program'))) {
                          await deleteProgramMutation.mutateAsync()
                        }
                      }}
                    >
                      {t('loyalty.delete_program')}
                    </Button>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.program_type')}</label>
                  <p className="text-gray-900 dark:text-gray-100">
                    {program.program_type === 'points' 
                      ? t('loyalty.program_points') 
                      : program.program_type === 'cashback' 
                      ? t('loyalty.program_cashback') 
                      : t('loyalty.program_hybrid')}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.points_per_currency')}</label>
                  <p className="text-gray-900 dark:text-gray-100">{program.points_per_currency}</p>
                </div>
                {program.currency_per_point && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.currency_per_point')}</label>
                    <p className="text-gray-900 dark:text-gray-100">{program.currency_per_point}</p>
                  </div>
                )}
                {program.cashback_percent && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.cashback_percent')}</label>
                    <p className="text-gray-900 dark:text-gray-100">{program.cashback_percent}%</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.use_levels')}</label>
                  <p className="text-gray-900 dark:text-gray-100">{program.use_levels ? 'Yes' : 'No'}</p>
                </div>
                {program.points_expiry_days && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.points_expiry_days')}</label>
                    <p className="text-gray-900 dark:text-gray-100">{formatDays(program.points_expiry_days, locale)}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {}
          {showProgramForm && canKeep && (
            <Modal title={program ? t('loyalty.edit_program') : t('loyalty.create_program')} onClose={() => setShowProgramForm(false)} busy={programMutation.isPending} wide>
                <form className="p-6" onSubmit={program ? handleUpdateProgram : handleCreateProgram} noValidate>
                  {programError && <div role="alert" className="mb-4"><FormError message={programError} /></div>}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor={`${fid}-program_type`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.program_type')}</label>
                      <select id={`${fid}-program_type`}
                        name="program_type"
                        defaultValue={program?.program_type}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        required
                      >
                        <option value="points">{t('loyalty.program_points')}</option>
                        <option value="cashback">{t('loyalty.program_cashback')}</option>
                        <option value="hybrid">{t('loyalty.program_hybrid')}</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`${fid}-points_per_currency`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.points_per_currency')}</label>
                      <input id={`${fid}-points_per_currency`}
                        type="number"
                        name="points_per_currency"
                        min="0"
                        max="1000000"
                        step="0.01"
                        defaultValue={program?.points_per_currency}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-points_name`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.points_name')}</label>
                      <input id={`${fid}-points_name`}
                        type="text"
                        name="points_name"
                        defaultValue={program?.points_name || 'Points'}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-currency_per_point`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.currency_per_point')}</label>
                      <input id={`${fid}-currency_per_point`}
                        type="number"
                        name="currency_per_point"
                        min="0"
                        max="100000000"
                        step="0.01"
                        defaultValue={program?.currency_per_point}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-cashback_percent`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.cashback_percent')}</label>
                      <input id={`${fid}-cashback_percent`}
                        type="number"
                        name="cashback_percent"
                        min="0"
                        max="100"
                        step="0.01"
                        defaultValue={program?.cashback_percent}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div className="flex items-center">
                      <input id={`${fid}-use_levels`}
                        type="checkbox"
                        name="use_levels"
                        defaultChecked={program?.use_levels}
                        className="mr-2"
                      />
                      <label htmlFor={`${fid}-use_levels`} className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('loyalty.use_levels')}</label>
                    </div>
                    <div>
                      <label htmlFor={`${fid}-points_expiry_days`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.points_expiry_days')}</label>
                      <input id={`${fid}-points_expiry_days`}
                        type="number"
                        name="points_expiry_days"
                        min="1"
                        max="36500"
                        defaultValue={program?.points_expiry_days}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div className="flex items-center">
                      <input id={`${fid}-birthday_bonus_enabled`}
                        type="checkbox"
                        name="birthday_bonus_enabled"
                        defaultChecked={program?.birthday_bonus_enabled}
                        className="mr-2"
                      />
                      <label htmlFor={`${fid}-birthday_bonus_enabled`} className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('loyalty.birthday_bonus_enabled')}</label>
                    </div>
                    <div>
                      <label htmlFor={`${fid}-birthday_bonus_points`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.birthday_bonus_points')}</label>
                      <input id={`${fid}-birthday_bonus_points`}
                        type="number"
                        name="birthday_bonus_points"
                        min="0"
                        max="1000000"
                        step="0.01"
                        defaultValue={program?.birthday_bonus_points}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-max_bonus_payment_percent`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.max_bonus_payment_percent')}</label>
                      <input id={`${fid}-max_bonus_payment_percent`}
                        type="number"
                        name="max_bonus_payment_percent"
                        min="0"
                        max="100"
                        step="0.01"
                        defaultValue={program?.max_bonus_payment_percent}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="loyalty-referral-cashback" className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.referral_cashback')}</label>
                      <input
                        id="loyalty-referral-cashback"
                        type="number"
                        name="referral_cashback"
                        min="0"
                        step="0.01"
                        defaultValue={program?.referral_cashback ?? undefined}
                        aria-describedby="loyalty-referral-cashback-hint"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                      <p id="loyalty-referral-cashback-hint" className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t('loyalty.referral_cashback_hint')}</p>
                    </div>
                    <div className="flex items-center">
                      <input id={`${fid}-is_active`}
                        type="checkbox"
                        name="is_active"
                        defaultChecked={program?.is_active ?? true}
                        className="mr-2"
                      />
                      <label htmlFor={`${fid}-is_active`} className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('loyalty.is_active')}</label>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-6">
                    <Button
                      type="submit"
                    >
                      {t('common.save')}
                    </Button>
                    <button
                      type="button"
                      onClick={() => setShowProgramForm(false)}
                      className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium dark:bg-gray-600 dark:text-gray-300"
                    >
                      {t('common.cancel')}
                    </button>
                  </div>
                </form>
            </Modal>
          )}
        </div>
      )}

      {}
      {activeTab === 'levels' && (
        <div className="ui-card rounded-lg p-6">
          {!program ? (
            <p className="text-gray-600 dark:text-gray-400">{t('loyalty.no_program')}</p>
          ) : isLoadingLevels ? (
            <LoadingSpinner />
          ) : (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{t('loyalty.levels')}</h2>
                {canKeep && (
                  <Button
                    onClick={() => {
                      setEditingLevel(null)
                      setShowLevelForm(true)
                    }}
                  >
                    {t('loyalty.add_level')}
                  </Button>
                )}
              </div>
              {levels.length === 0 ? (
                <p className="text-gray-600 dark:text-gray-400">{t('loyalty.no_levels')}</p>
              ) : (
                <div className="space-y-4">
                  {levels.map((level: LoyaltyLevel) => (
                    <div key={level.id} className="border border-gray-200 rounded-lg p-4 dark:border-gray-700">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          {level.color && (
                            <div
                              className="w-6 h-6 rounded-full"
                              style={{ backgroundColor: level.color }}
                            />
                          )}
                          <div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{level.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Level {level.level_number} • Min: {level.min_spending} €</p>
                            {level.benefits && <p className="text-sm text-gray-600 mt-1 dark:text-gray-400">{level.benefits}</p>}
                          </div>
                        </div>
                        {canKeep && (
                          <div className="flex gap-2">
                            <Button
                              onClick={() => {
                                setEditingLevel(level)
                                setShowLevelForm(true)
                              }}
                            >
                              {t('common.edit')}
                            </Button>
                            <Button
                              variant="danger"
                              onClick={async () => {
                                if (window.confirm(t('loyalty.confirm_delete_level'))) {
                                  await deleteLevelMutation.mutateAsync(level.id)
                                }
                              }}
                            >
                              {t('common.delete')}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {}
          {showLevelForm && canKeep && program && (
            <Modal title={editingLevel ? t('loyalty.edit_level') : t('loyalty.add_level')} onClose={() => setShowLevelForm(false)} busy={createLevelMutation.isPending || updateLevelMutation.isPending} wide>
                <form className="p-6"
                  onSubmit={async (e) => {
                    e.preventDefault()
                    const formData = new FormData(e.currentTarget)
                    const levelData: Partial<LoyaltyLevel> = {
                      program_id: program.id,
                      name: formData.get('name') as string,
                      level_number: parseInt(formData.get('level_number') as string),
                      min_spending: parseFloat(formData.get('min_spending') as string),
                      points_multiplier: formData.get('points_multiplier') ? parseFloat(formData.get('points_multiplier') as string) : 1.0,
                      cashback_multiplier: formData.get('cashback_multiplier') ? parseFloat(formData.get('cashback_multiplier') as string) : 1.0,
                      benefits: formData.get('benefits') as string || undefined,
                      color: formData.get('color') as string || undefined,
                    }
                    try {
                      if (editingLevel) {
                        await updateLevelMutation.mutateAsync({ id: editingLevel.id, data: levelData })
                      } else {
                        await createLevelMutation.mutateAsync(levelData)
                      }
                      setShowLevelForm(false)
                      setEditingLevel(null)
                    } catch (error) {
                      console.error('Error saving level:', error)
                    }
                  }}
                >
                  <div className="space-y-4">
                    <div>
                      <label htmlFor={`${fid}-level_name`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.level_name')} *</label>
                      <input id={`${fid}-level_name`}
                        type="text"
                        name="name"
                        defaultValue={editingLevel?.name}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-level_number`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.level_number')} *</label>
                      <input id={`${fid}-level_number`}
                        type="number"
                        name="level_number"
                        min="1"
                        defaultValue={editingLevel?.level_number || 1}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-min_spending`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.min_spending')} *</label>
                      <input id={`${fid}-min_spending`}
                        type="number"
                        name="min_spending"
                        step="0.01"
                        min="0"
                        defaultValue={editingLevel?.min_spending}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-points_multiplier`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.points_multiplier')}</label>
                      <input id={`${fid}-points_multiplier`}
                        type="number"
                        name="points_multiplier"
                        step="0.01"
                        min="0"
                        defaultValue={editingLevel?.points_multiplier || 1.0}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-cashback_multiplier`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.cashback_multiplier')}</label>
                      <input id={`${fid}-cashback_multiplier`}
                        type="number"
                        name="cashback_multiplier"
                        step="0.01"
                        min="0"
                        defaultValue={editingLevel?.cashback_multiplier || 1.0}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-benefits`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.benefits')}</label>
                      <textarea id={`${fid}-benefits`}
                        name="benefits"
                        rows={3}
                        defaultValue={editingLevel?.benefits}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-color`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.color')}</label>
                      <input id={`${fid}-color`}
                        type="color"
                        name="color"
                        defaultValue={editingLevel?.color || '#3B82F6'}
                        className="w-full h-10 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-6">
                    <Button
                      type="submit"
                    >
                      {t('common.save')}
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLevelForm(false)
                        setEditingLevel(null)
                      }}
                      className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium dark:bg-gray-600 dark:text-gray-300"
                    >
                      {t('common.cancel')}
                    </button>
                  </div>
                </form>
            </Modal>
          )}
        </div>
      )}

      {}
      {activeTab === 'promotions' && (
        <div className="ui-card rounded-lg p-6">
          {!program ? (
            <p className="text-gray-600 dark:text-gray-400">{t('loyalty.no_program')}</p>
          ) : isLoadingPromotions ? (
            <LoadingSpinner />
          ) : (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{t('loyalty.promotions')}</h2>
                {canKeep && (
                  <Button
                    onClick={() => {
                      setEditingPromotion(null)
                      setPromotionType('double_points')
                      setShowPromotionForm(true)
                    }}
                  >
                    {t('loyalty.add_promotion')}
                  </Button>
                )}
              </div>
              {promotions.length === 0 ? (
                <p className="text-gray-600 dark:text-gray-400">{t('loyalty.no_promotions')}</p>
              ) : (
                <div className="space-y-4">
                  {promotions.map((promotion: LoyaltyPromotion) => (
                    <div key={promotion.id} className="border border-gray-200 rounded-lg p-4 dark:border-gray-700">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{promotion.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {showDay(promotion.start_date)} - {showDay(promotion.end_date)}
                          </p>
                          <p className={`text-sm mt-1 ${promotion.is_active ? 'text-[var(--tint-green-ink)]' : 'text-gray-500'}`}>
                            {promotion.is_active ? 'Active' : 'Inactive'}
                          </p>
                        </div>
                        {canKeep && (
                          <div className="flex gap-2">
                            <Button
                              onClick={() => {
                                setEditingPromotion(promotion)
                                setPromotionType(promotion.promotion_type)
                                setShowPromotionForm(true)
                              }}
                            >
                              {t('common.edit')}
                            </Button>
                            <Button
                              variant="danger"
                              onClick={async () => {
                                if (window.confirm(t('loyalty.confirm_delete_promotion'))) {
                                  await deletePromotionMutation.mutateAsync(promotion.id)
                                }
                              }}
                            >
                              {t('common.delete')}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {}
          {showPromotionForm && canKeep && program && (
            <Modal title={editingPromotion ? t('loyalty.edit_promotion') : t('loyalty.add_promotion')} onClose={() => setShowPromotionForm(false)} busy={createPromotionMutation.isPending || updatePromotionMutation.isPending} wide>
                <form className="p-6"
                  onSubmit={async (e) => {
                    e.preventDefault()
                    setPromotionError('')
                    const formData = new FormData(e.currentTarget)
                    const promotionData: Partial<LoyaltyPromotion> = {
                      program_id: program.id,
                      name: formData.get('name') as string,
                      description: formData.get('description') as string || undefined,
                      promotion_type: formData.get('promotion_type') as LoyaltyPromotion['promotion_type'],
                      start_date: formData.get('start_date') as string,
                      end_date: formData.get('end_date') as string,
                      min_amount: formData.get('min_amount') ? parseFloat(formData.get('min_amount') as string) : undefined,
                      client_id: formData.get('client_id') ? parseInt(formData.get('client_id') as string) : undefined,
                      service_ids: formData.get('service_ids') ? JSON.stringify((formData.get('service_ids') as string).split(',').map(id => parseInt(id.trim()))) : undefined,
                      is_active: formData.get('is_active') === 'on',
                    }
                    
                    const selectedPromotionType = promotionData.promotion_type
                    if (selectedPromotionType === 'double_points') {
                      promotionData.points_multiplier = formData.get('points_multiplier') ? parseFloat(formData.get('points_multiplier') as string) : 2.0
                    } else if (selectedPromotionType === 'extra_cashback') {
                      promotionData.cashback_percent = formData.get('cashback_percent') ? parseFloat(formData.get('cashback_percent') as string) : undefined
                    } else if (selectedPromotionType === 'bonus_points') {
                      promotionData.bonus_points = formData.get('bonus_points') ? parseFloat(formData.get('bonus_points') as string) : undefined
                    } else if (selectedPromotionType === 'discount') {
                      promotionData.discount_percent = formData.get('discount_percent') ? parseFloat(formData.get('discount_percent') as string) : undefined
                    }
                    
                    try {
                      if (editingPromotion) {
                        await updatePromotionMutation.mutateAsync({ id: editingPromotion.id, data: promotionData })
                      } else {
                        await createPromotionMutation.mutateAsync(promotionData)
                      }
                      setShowPromotionForm(false)
                      setEditingPromotion(null)
                      setPromotionType('double_points')
                    } catch (error) {
                      setPromotionError(apiErrorMessage(error, t('common.error_saving')))
                    }
                  }}
                >
                  {promotionError && <div role="alert" className="mb-4"><FormError message={promotionError} /></div>}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor={`${fid}-promotion_name`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.promotion_name')} *</label>
                      <input id={`${fid}-promotion_name`}
                        type="text"
                        name="name"
                        defaultValue={editingPromotion?.name}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-promotion_type`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.promotion_type')} *</label>
                      <select id={`${fid}-promotion_type`}
                        name="promotion_type"
                        value={promotionType}
                        onChange={(e) => setPromotionType(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        required
                      >
                        <option value="double_points">{t('loyalty.promotion_double_points')}</option>
                        <option value="extra_cashback">{t('loyalty.promotion_extra_cashback')}</option>
                        <option value="bonus_points">{t('loyalty.promotion_bonus_points')}</option>
                        <option value="discount">{t('loyalty.promotion_discount')}</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`${fid}-description`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.description')}</label>
                      <textarea id={`${fid}-description`}
                        name="description"
                        defaultValue={editingPromotion?.description || ''}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor={`${fid}-start_date`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.start_date')} *</label>
                        <input id={`${fid}-start_date`}
                          type="date"
                          name="start_date"
                          defaultValue={editingPromotion?.start_date ? editingPromotion.start_date.split('T')[0] : ''}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor={`${fid}-end_date`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.end_date')} *</label>
                        <input id={`${fid}-end_date`}
                          type="date"
                          name="end_date"
                          defaultValue={editingPromotion?.end_date ? editingPromotion.end_date.split('T')[0] : ''}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor={`${fid}-min_amount`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.min_amount')}</label>
                      <input id={`${fid}-min_amount`}
                        type="number"
                        name="min_amount"
                        step="0.01"
                        min="0"
                        defaultValue={editingPromotion?.min_amount}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-client_id`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.promotionClientId')}</label>
                      <input id={`${fid}-client_id`}
                        type="number"
                        name="client_id"
                        defaultValue={editingPromotion?.client_id}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${fid}-service_ids`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.promotionServiceIds')}</label>
                      <input id={`${fid}-service_ids`}
                        type="text"
                        name="service_ids"
                        defaultValue={editingPromotion?.service_ids ? JSON.parse(editingPromotion.service_ids).join(', ') : ''}
                        placeholder="1, 2, 3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                      />
                    </div>
                    {promotionType === 'double_points' && (
                      <div>
                        <label htmlFor={`${fid}-points_multiplier2`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.points_multiplier')}</label>
                        <input id={`${fid}-points_multiplier2`}
                          type="number"
                          name="points_multiplier"
                          step="0.01"
                          min="0"
                          defaultValue={editingPromotion?.points_multiplier || 2.0}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        />
                      </div>
                    )}
                    {promotionType === 'extra_cashback' && (
                      <div>
                        <label htmlFor={`${fid}-cashback_percent2`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.cashback_percent')}</label>
                        <input id={`${fid}-cashback_percent2`}
                          type="number"
                          name="cashback_percent"
                          step="0.01"
                          min="0"
                          max="100"
                          defaultValue={editingPromotion?.cashback_percent}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        />
                      </div>
                    )}
                    {promotionType === 'bonus_points' && (
                      <div>
                        <label htmlFor={`${fid}-bonus_points`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.bonus_points')}</label>
                        <input id={`${fid}-bonus_points`}
                          type="number"
                          name="bonus_points"
                          step="0.01"
                          min="0"
                          defaultValue={editingPromotion?.bonus_points}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        />
                      </div>
                    )}
                    {promotionType === 'discount' && (
                      <div>
                        <label htmlFor={`${fid}-discount_percent`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.discount_percent')}</label>
                        <input id={`${fid}-discount_percent`}
                          type="number"
                          name="discount_percent"
                          step="0.01"
                          min="0"
                          max="100"
                          defaultValue={editingPromotion?.discount_percent}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                        />
                      </div>
                    )}
                    <div className="flex items-center">
                      <input id={`${fid}-promotion_is_active`}
                        type="checkbox"
                        name="is_active"
                        defaultChecked={editingPromotion?.is_active ?? true}
                        className="mr-2"
                      />
                      <label htmlFor={`${fid}-promotion_is_active`} className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('loyalty.is_active')}</label>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-6">
                    <Button
                      type="submit"
                    >
                      {t('common.save')}
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowPromotionForm(false)
                        setEditingPromotion(null)
                        setPromotionType('double_points')
                      }}
                      className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium dark:bg-gray-600 dark:text-gray-300"
                    >
                      {t('common.cancel')}
                    </button>
                  </div>
                </form>
            </Modal>
          )}
        </div>
      )}

      {}
      {activeTab === 'transactions' && (
        <div className="ui-card rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 dark:text-gray-100">{t('loyalty.transactions')}</h2>
          
          {!program ? (
            <p className="text-gray-600 dark:text-gray-400">{t('loyalty.no_program')}</p>
          ) : (
            <>
              {}
              <div className="mb-6 flex gap-4">
                <div className="flex-1">
                  <label htmlFor={`${fid}-client_id_tx`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.clientId')}</label>
                  <input id={`${fid}-client_id_tx`}
                    type="number"
                    value={selectedClientId || ''}
                    onChange={(e) => setSelectedClientId(e.target.value ? parseInt(e.target.value) : null)}
                    placeholder={t('loyalty.clientIdPlaceholder')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor={`${fid}-transaction_type`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('loyalty.transaction_type')}</label>
                  <select id={`${fid}-transaction_type`}
                    value={transactionType || ''}
                    onChange={(e) => setTransactionType(e.target.value || null)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                  >
                    <option value="">{t('loyalty.allTypes')}</option>
                    <option value="earned">{t('loyalty.transaction_earned')}</option>
                    <option value="spent">{t('loyalty.transaction_spent')}</option>
                    <option value="birthday_bonus">{t('loyalty.transaction_birthday')}</option>
                    <option value="level_up">{t('loyalty.transaction_level_up')}</option>
                  </select>
                </div>
              </div>

              {}
              {selectedClientId ? (
                <TransactionsList clientId={selectedClientId} transactionType={transactionType} />
              ) : (
                <p className="text-gray-600 dark:text-gray-400">{t('loyalty.enterClientId')}</p>
              )}
            </>
          )}
        </div>
      )}

      {}
      {activeTab === 'analytics' && (
        <div className="ui-card rounded-lg p-6">
          <LoyaltyAnalytics />
        </div>
      )}

      {}
      {activeTab === 'promo' && seesCodes && <PromoCodesCard readOnly={!canKeep} />}
      {activeTab === 'gifts' && seesOffers && (
        <GiftOffers canReverse={isAdmin} canEdit={keepsOffers} showCertificates={seesCertificates} />
      )}
    </div>
  )
}
