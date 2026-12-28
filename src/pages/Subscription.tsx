import React, { useState, type ReactNode } from 'react'
import { useWorkspaceAccess } from '../hooks/useWorkspaceAccess'
import { useSubscriptionTab } from '../hooks/useSalonSms'
import MessagingCatalog from '../components/subscription/MessagingCatalog'
import PilotSubscription from '../components/subscription/PilotSubscription'
import QueryError from '../components/QueryError'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from '../hooks/useTranslation'
import { useAuthStore } from '../store/authStore'
import api from '../api/client'
import { apiErrorMessage, apiErrorStatus } from '../api/errors'
import { SUPPORT_EMAIL } from '../utils/support'
import LoadingSpinner from '../components/LoadingSpinner'
import CheckoutReturn from '../components/CheckoutReturn'
import TrialBanner from '../components/TrialBanner'
import { useLabels } from '../i18n/labels'
import { formatDays } from '../utils/plural'
import type { Schema, EntitlementsUsageOut } from '../api/types'
import Button from '../ui/Button'
import Select from '../ui/Select'
import StatusBadge from '../ui/StatusBadge'
import InvoicesCard from '../components/subscription/InvoicesCard'
import BankTransferButton from '../components/subscription/BankTransferButton'
import CardPortalButton from '../components/subscription/CardPortalButton'
import InvoiceDetailsCard from '../components/subscription/InvoiceDetailsCard'

type Subscription = Schema<'SubscriptionOut'>
type SubscriptionPlan = Schema<'SubscriptionPlanOut'>
type Transaction = Schema<'TransactionOut'>

interface TrialStatus {
  is_trial_active: boolean
  is_trial: boolean
  trial_start: string | null
  trial_end: string | null
  has_access: boolean
}

export default function Subscription() {
  const access = useWorkspaceAccess()
  if (access.isLoading) return <LoadingSpinner />
  if (access.isError) return <QueryError retry={access.refetch} />
  if (!access.data) return null
  return access.data.pilot_mode ? <PilotSubscription access={access.data} /> : <PaidSubscription />
}

// Outside the pilot the page opens on the plans; messages and SMS packs are its second section.
function PaidSubscription() {
  const { t } = useTranslation()
  const { tab, setTab } = useSubscriptionTab()
  const section = tab === 'messaging' ? 'messaging' : 'plans'
  const switcher = <label className="mb-6 flex max-w-xs flex-col gap-2 text-sm font-medium text-[var(--workspace-ink)]">
    {t('subscription.section')}
    <Select className="border-[var(--workspace-control)] bg-[var(--workspace-panel)]" value={section} onChange={(event) => setTab(event.target.value)}>
      <option value="plans">{t('subscription.plan')}</option>
      <option value="messaging">{t('messaging.tab')}</option>
    </Select>
  </label>
  if (section === 'plans') return <LegacySubscription switcher={switcher} />
  return <div className="max-w-4xl">
    <h1 className="page-title mb-6">{t('subscription.title')}</h1>
    {switcher}
    <MessagingCatalog />
  </div>
}

function LegacySubscription({ switcher }: { switcher: ReactNode }) {
  const { t, locale } = useTranslation()
  const { user } = useAuthStore()
  const labels = useLabels()
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  // checkout answered 403: the API counts us as staff even if we couldn't tell up front
  const [checkoutForbidden, setCheckoutForbidden] = useState(false)

  // The owner pays for the whole team; /users/me gives employer_id for anyone on someone's staff.
  const isStaff = user?.role === 'employee' || !!user?.employer_id || checkoutForbidden
  const isPayer = !isStaff && (user?.role === 'admin' || user?.role === 'business_owner' || user?.role === 'specialist')

  const { data: subscription, isLoading: subscriptionLoading } = useQuery<Subscription | null>({
    queryKey: ['subscription'],
    queryFn: async () => {
      const { data } = await api.get('/subscriptions/me')
      return data
    },
    enabled: isPayer,
  })

  const { data: trialStatus } = useQuery<TrialStatus>({
    queryKey: ['trial-status'],
    queryFn: async () => {
      const { data } = await api.get('/subscriptions/trial/status')
      return data
    },
  })

  const { data: usageData } = useQuery<EntitlementsUsageOut>({
    queryKey: ['subscription-usage'],
    queryFn: async () => {
      const { data } = await api.get<EntitlementsUsageOut>('/subscriptions/usage')
      return data
    },
  })

  const { data: plans, isLoading: plansLoading } = useQuery<SubscriptionPlan[]>({
    queryKey: ['subscription-plans'],
    queryFn: async () => {
      const { data } = await api.get('/subscriptions/plans?active_only=true')
      return data.filter((plan: SubscriptionPlan) => !plan.is_trial)
    },
  })

  const availablePlans = React.useMemo<SubscriptionPlan[]>(() => {
    if (!plans || plans.length === 0) {
      return []
    }
    
    const nonTrialPlans = plans.filter((plan) => !plan.is_trial)
    
    if (nonTrialPlans.length === 0) {
      return []
    }
    
    if (user?.role === 'admin' || user?.role === 'business_owner') {
      const adminPlans = nonTrialPlans.filter((plan) => {
        const code = plan.code?.toLowerCase() || ''
        const matches = code.includes('admin') || 
               code.includes('unlimited') ||
               (plan.price >= 50 && !code.includes('solo'))
        return matches
      })

      if (adminPlans.length > 0) {
        return adminPlans
      }
      const fallback = nonTrialPlans.filter((plan) => plan.price >= 30)
      return fallback
    }
    
    if (user?.role === 'specialist') {
      const soloPlans = nonTrialPlans.filter((plan) => {
        const code = plan.code?.toLowerCase() || ''
        return code.includes('solo') ||
               (plan.price < 50 && !code.includes('admin'))
      })
      
      if (soloPlans.length > 0) {
        return soloPlans
      }
      return nonTrialPlans.filter((plan) => plan.price < 50)
    }
    
    return []
  }, [plans, user?.role])

  // Paying goes through Stripe Checkout only. Creating a subscription directly is
  // admin-only on the API now (403), so there's no fallback when Stripe is down.
  const changePlanHint = t('subscription.changePlan').replace('{email}', SUPPORT_EMAIL)
  const handleSubscribe = async (planId: number) => {
    setLoading(true)
    setError('')
    try {
      const { data: checkoutData } = await api.post('/subscriptions/checkout/create-session', null, {
        params: { plan_id: planId },
      })
      if (checkoutData?.url) {
        window.location.href = checkoutData.url
        return
      }
      setError(t('subscription.checkoutUnavailable'))
    } catch (err) {
      if (apiErrorStatus(err) === 403) {
        setCheckoutForbidden(true)
        return
      }
      if (apiErrorStatus(err) === 409) {
        setError(changePlanHint)
        return
      }
      setError(
        apiErrorStatus(err) === 503
          ? t('subscription.checkoutUnavailable')
          : apiErrorMessage(err, t('subscription.failed_subscribe'))
      )
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (cancelAtPeriodEnd: boolean = true) => {
    if (!subscription) return
    
    setLoading(true)
    setError('')
    try {
      await api.post(`/subscriptions/${subscription.id}/cancel`, {
        cancel_at_period_end: cancelAtPeriodEnd,
      })
      queryClient.invalidateQueries({ queryKey: ['subscription'] })
      queryClient.invalidateQueries({ queryKey: ['subscription-history'] })
    } catch (err) {
      setError(apiErrorMessage(err, t('subscription.failed_cancel')))
    } finally {
      setLoading(false)
    }
  }

  const handleReactivate = async () => {
    if (!subscription) return
    
    setLoading(true)
    setError('')
    try {
      await api.post(`/subscriptions/${subscription.id}/reactivate`, {})
      queryClient.invalidateQueries({ queryKey: ['subscription'] })
      queryClient.invalidateQueries({ queryKey: ['subscription-history'] })
    } catch (err) {
      setError(apiErrorMessage(err, t('subscription.failed_reactivate')))
    } finally {
      setLoading(false)
    }
  }

  const { data: transactions } = useQuery<Transaction[]>({
    queryKey: ['subscription-transactions', subscription?.id],
    queryFn: async () => {
      if (!subscription) return []
      const { data } = await api.get(`/subscriptions/${subscription.id}/transactions`)
      return data
    },
    enabled: !!subscription,
  })

  const { data: subscriptionHistory } = useQuery<Subscription[]>({
    queryKey: ['subscription-history'],
    queryFn: async () => {
      const { data } = await api.get('/subscriptions/history')
      return data
    },
    enabled: isPayer,
  })

  if (subscriptionLoading || plansLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (isStaff) {
    return (
      <div>
        <h1 className="page-title mb-6">{t('subscription.title')}</h1>
        {switcher}
        <div className="bg-[var(--tint-green)] border border-[color-mix(in_srgb,var(--tint-green-ink)_25%,transparent)] rounded-lg p-4">
          <p className="text-[var(--tint-green-ink)]">{t('subscription.paidByOwner')}</p>
        </div>
        {trialStatus && trialStatus.has_access === false && (
          <div className="mt-4 bg-[var(--tint-amber)] border border-[color-mix(in_srgb,var(--tint-amber-ink)_25%,transparent)] rounded-lg p-4">
            <p className="text-[var(--tint-amber-ink)]">{t('subscription.ownerPlanInactive')}</p>
          </div>
        )}
      </div>
    )
  }

  if (!isPayer) {
    return (
      <div>
        <div className="bg-[var(--workspace-accent-soft)] border border-[var(--workspace-accent-line)] rounded-lg p-4">
          <p className="text-[var(--workspace-accent-ink)]">
            {t('subscription.notRequired')}
          </p>
        </div>
      </div>
    )
  }

  // every new specialist starts on an active trial subscription - that must not lock the
  // paid plans, only the plan you're actually paying for counts as current
  const isCurrentPlan = (plan: SubscriptionPlan) =>
    subscription?.status === 'active' && !subscription.is_trial && subscription.plan_id === plan.id

  // a second subscription is refused by the API; changing the plan goes through support for now
  const paysAlready = !!subscription && !subscription.is_trial && subscription.provider === 'stripe'
    && ['active', 'pending_cancellation', 'past_due'].includes(subscription.status ?? '')

  // XT-1158: a live card subscription moves to another plan in place; Stripe settles the difference
  // XT-1171: the row stays "active" after the trial's end; say what it is
  const endedTrial = (sub: Subscription) => !!sub.is_trial && !!sub.trial_end && new Date(sub.trial_end).getTime() <= Date.now()
  const trialOver = !!subscription && endedTrial(subscription)
  // no limit from the api: unlimited while a plan runs, nothing at all when none does
  const noLimit = !subscription || trialOver || ['expired', 'cancelled'].includes(subscription.status ?? '') ? '—' : '∞'
  const canSwitch = paysAlready && subscription?.status === 'active' && !subscription.cancel_at_period_end && !subscription.offer_code
  // XT-1197: Stripe would move the billing date and charge at once between monthly and yearly, so that stays with support
  const interval = (plan: { period_days: number }) => (plan.period_days >= 365 ? 'year' : 'month')

  const handleSwitch = async (planId: number) => {
    if (!subscription || !window.confirm(t('subscription.switchConfirm'))) return
    setLoading(true)
    setError('')
    try {
      await api.post(`/subscriptions/${subscription.id}/change-plan`, { plan_id: planId })
      await queryClient.invalidateQueries({ queryKey: ['subscription'] })
      queryClient.invalidateQueries({ queryKey: ['subscription-usage'] })
    } catch (err) {
      setError(apiErrorMessage(err, t('subscription.switchFailed')))
    } finally {
      setLoading(false)
    }
  }

  const planById = (id: number) => plans?.find((plan) => plan.id === id)
  const currentPaidPlan = subscription ? planById(subscription.plan_id) : undefined
  const intervalLocked = (plan: { period_days: number }) => canSwitch && !!currentPaidPlan && interval(plan) !== interval(currentPaidPlan)

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString()
  }

  const getDaysRemaining = (endDate?: string | null) => {
    if (!endDate) return null
    const end = new Date(endDate)
    const now = new Date()
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }

  return (
    <div>
      <h1 className="page-title mb-6">
        {t('subscription.title')}
      </h1>
      {switcher}
      <CheckoutReturn />

      {/* Usage and Entitlements */}
      {usageData && (
        <div className="ui-card mb-8 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              {t('subscription.usage_title')}
            </h2>
            <span className="shrink-0 whitespace-nowrap text-xs font-mono bg-[var(--workspace-fill)] px-2.5 py-1 rounded text-[var(--workspace-muted)]">
              {usageData.period}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* CRM active clients */}
            <div className="border border-[var(--workspace-line)] rounded-lg p-4 bg-[var(--workspace-fill)]">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-sm text-[var(--workspace-muted)]">
                  {t('subscription.crm_usage')}
                </span>
                <StatusBadge tone={usageData.crm.is_within_limit ? 'success' : 'warning'} className="px-2 font-semibold">
                  {usageData.crm.is_within_limit
                    ? t('subscription.within_limit')
                    : t('subscription.limit_exceeded')}
                </StatusBadge>
              </div>
              <div className="text-2xl font-bold text-[var(--workspace-ink)]">
                {usageData.crm.visits}
                <span className="text-sm font-normal text-[var(--workspace-muted)] ml-1">
                  / {usageData.crm.limit ?? noLimit}
                </span>
              </div>
              {usageData.crm.offer_code && (
                <div className="text-xs text-[var(--workspace-muted)] mt-1">
                  {t('subscription.plan_label')}: {usageData.crm.offer_code}
                </div>
              )}
            </div>

            {/* AI Sasha daily requests */}
            <div className="border border-[var(--workspace-line)] rounded-lg p-4 bg-[var(--workspace-fill)]">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-sm text-[var(--workspace-muted)]">
                  {t('subscription.ai_usage')}
                </span>
                <StatusBadge tone={usageData.ai.is_within_limit ? 'accent' : 'warning'} className="px-2 font-semibold">
                  {usageData.ai.is_within_limit
                    ? t('subscription.within_limit')
                    : t('subscription.limit_exceeded')}
                </StatusBadge>
              </div>
              <div className="text-2xl font-bold text-[var(--workspace-ink)]">
                {usageData.ai.daily_requests_used}
                <span className="text-sm font-normal text-[var(--workspace-muted)] ml-1">
                  / {usageData.ai.daily_requests_limit ?? noLimit}
                </span>
              </div>
              {usageData.ai.offer_code && (
                <div className="text-xs text-[var(--workspace-muted)] mt-1">
                  {t('subscription.plan_label')}: {usageData.ai.offer_code}
                </div>
              )}
            </div>
          </div>
        </div>
      )}


      {}
      {subscription && (
        <div className="ui-card mb-8 rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold">
              {t('subscription.currentSubscription')}
            </h2>
            <div className="flex flex-wrap items-start justify-end gap-2">
              {subscription.provider === 'stripe' && !subscription.is_trial && <CardPortalButton />}
              {subscription.status === 'pending_cancellation' && (
                <Button
                  variant="primary"
                  onClick={handleReactivate}
                  disabled={loading}
                >
                  {t('subscription.reactivate')}
                </Button>
              )}
              {(subscription.status === 'active' || subscription.status === 'pending_cancellation') && !subscription.is_trial && (
                <Button
                  variant="danger"
                  onClick={() => {
                    if (confirm(t('subscription.confirmCancel').replace('{date}', formatDate(subscription.current_period_end)))) void handleCancel(true)
                  }}
                  disabled={loading || subscription.cancel_at_period_end}
                >
                  {subscription.cancel_at_period_end
                    ? t('subscription.cancelled')
                    : t('subscription.cancel')}
                </Button>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[var(--workspace-muted)]">{t('subscription.status_label')}:</span>
              <span
                className={`font-medium ${
                  trialOver ? 'text-[var(--tint-red-ink)]'
                  : subscription.status === 'active' || subscription.status === 'pending_cancellation'
                    ? 'text-[var(--tint-green-ink)]'
                    : subscription.status === 'cancelled' || subscription.status === 'expired'
                    ? 'text-[var(--tint-red-ink)]'
                    : 'text-[var(--tint-amber-ink)]'
                }`}
              >
                {trialOver ? t('subscription.trialEnded') : labels.subscriptionStatus(subscription.status)}
              </span>
            </div>
            {subscription.cancel_at_period_end && subscription.current_period_end && (
              <div className="flex justify-between">
                <span className="text-[var(--workspace-muted)]">{t('subscription.cancellation_date')}:</span>
                <span className="font-medium text-[var(--tint-amber-ink)]">
                  {formatDate(subscription.current_period_end)} ({t('subscription.days_remaining').replace('{days}', formatDays(getDaysRemaining(subscription.current_period_end) ?? 0, locale))})
                </span>
              </div>
            )}
            {subscription.is_trial && (
              <>
                <div className="flex justify-between">
                  <span className="text-[var(--workspace-muted)]">{t('subscription.trial_period')}:</span>
                  <span className="font-medium text-[var(--tint-amber-ink)]">{trialOver ? t('subscription.trialEnded') : t('subscription.trial_period_active')}</span>
                </div>
                {subscription.trial_end && (
                  <div className="flex justify-between">
                    <span className="text-[var(--workspace-muted)]">{t('subscription.trialEnds')}:</span>
                    <span className="font-medium">
                      {formatDate(subscription.trial_end)} ({t('subscription.days_remaining').replace('{days}', formatDays(getDaysRemaining(subscription.trial_end) ?? 0, locale))})
                    </span>
                  </div>
                )}
              </>
            )}
            {subscription.current_period_end && !subscription.cancel_at_period_end && (
              <div className="flex justify-between">
                <span className="text-[var(--workspace-muted)]">{t('subscription.period_ends')}:</span>
                <span className="font-medium">{formatDate(subscription.current_period_end)}</span>
              </div>
            )}
          </div>

          {}
          {transactions && transactions.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[var(--workspace-line)]">
              <h3 className="text-lg font-semibold mb-3">
                {t('subscription.transactionHistory')}
              </h3>
              <div className="space-y-2">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex justify-between items-center p-2 bg-[var(--workspace-fill)] rounded">
                    <div>
                      <div className="font-medium">{labels.paymentMethod(transaction.payment_method)}</div>
                      <div className="text-sm text-[var(--workspace-muted)]">
                        {transaction.transaction_date
                          ? formatDate(transaction.transaction_date)
                          : formatDate(transaction.created_at)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">
                        {transaction.amount > 0 ? `${transaction.amount}${transaction.currency?.toUpperCase() || '€'}` : '-'}
                      </div>
                      <div
                        className={`text-sm ${
                          transaction.status === 'succeeded'
                            ? 'text-[var(--tint-green-ink)]'
                            : transaction.status === 'failed'
                            ? 'text-[var(--tint-red-ink)]'
                            : 'text-[var(--workspace-muted)]'
                        }`}
                      >
                        {labels.transactionStatus(transaction.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Trial banner */}
      <TrialBanner />

      {}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {t('subscription.availablePlans')}
        </h2>
        {paysAlready && !canSwitch && <p className="mb-4 text-sm text-[var(--workspace-muted)]">{changePlanHint}</p>}
        {availablePlans.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availablePlans.map((plan) => (
              <div
                key={plan.id}
                className="ui-card rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold mb-2">{labels.planName(plan)}</h3>
                {labels.planFeatures(plan) && (
                  <p className="mb-3 text-sm text-[var(--workspace-muted)]">{labels.planFeatures(plan)}</p>
                )}
                <div className="mb-4">
                  <span className="text-3xl font-bold">{plan.price}€</span>
                  <span className="text-[var(--workspace-muted)]">{t(plan.period_days >= 365 ? 'subscription.per_year' : 'subscription.per_month')}</span>
                </div>
                <div className="mb-4 text-sm text-[var(--workspace-muted)]">
                  <p>{t('subscription.period_days')}: {formatDays(plan.period_days, locale)}</p>
                </div>
                <Button
                  onClick={() => (canSwitch ? handleSwitch(plan.id) : handleSubscribe(plan.id))}
                  disabled={loading || isCurrentPlan(plan) || (paysAlready && !canSwitch) || (!isCurrentPlan(plan) && intervalLocked(plan))}
                  variant={isCurrentPlan(plan) ? 'secondary' : 'primary'}
                  className="w-full"
                >
                  {isCurrentPlan(plan) ? t('subscription.currentPlan')
                    : intervalLocked(plan) ? t('subscription.switchViaSupport')
                    : canSwitch ? t('subscription.switchPlan') : t('subscription.subscribe')}
                </Button>
                {!isCurrentPlan(plan) && intervalLocked(plan) && (
                  <p className="mt-2 text-sm text-[var(--workspace-muted)]">{t('subscription.switchInterval').replace('{email}', SUPPORT_EMAIL)}</p>
                )}
                {user?.role === 'business_owner' && !isCurrentPlan(plan) && (
                  <BankTransferButton planId={plan.id} disabled={loading} />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[var(--tint-amber)] border border-[color-mix(in_srgb,var(--tint-amber-ink)_25%,transparent)] rounded-lg p-6 text-center">
            <p className="text-[var(--tint-amber-ink)] mb-2">
              {t('subscription.noPlansAvailable')}
            </p>
            <p className="text-sm text-[var(--tint-amber-ink)]">
              {t('subscription.contactAdmin')}
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-[var(--tint-red)] border border-[color-mix(in_srgb,var(--tint-red-ink)_25%,transparent)] text-[var(--tint-red-ink)] rounded-lg">
          {error}
        </div>
      )}

      {!subscription && !trialStatus?.is_trial && (
        <div className="bg-[var(--workspace-fill)] border border-[var(--workspace-line)] rounded-lg p-6 text-center">
          <p className="text-[var(--workspace-muted)] mb-4">
            {t('subscription.noSubscription')}
          </p>
          {availablePlans && availablePlans.length > 0 && (
            <p className="text-sm text-[var(--workspace-muted)]">
              {t('subscription.selectPlan')}
            </p>
          )}
        </div>
      )}

      {user?.role === 'business_owner' && (
        <div className="mt-8 grid gap-6">
          <InvoicesCard />
          <InvoiceDetailsCard />
        </div>
      )}
      {subscriptionHistory && subscriptionHistory.length > 1 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">
            {t('subscription.history')}
          </h2>
          <div className="ui-card rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-[var(--workspace-line)]">
              <thead className="bg-[var(--workspace-fill)]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[var(--workspace-muted)] uppercase">
                    {t('subscription.plan_label')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[var(--workspace-muted)] uppercase">
                    {t('subscription.status_label')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[var(--workspace-muted)] uppercase">
                    {t('subscription.created_label')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[var(--workspace-muted)] uppercase">
                    {t('subscription.period_end_label')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[var(--workspace-panel)] divide-y divide-[var(--workspace-line)]">
                {subscriptionHistory
                  .filter((sub: Subscription) => sub.id !== subscription?.id)
                  .map((sub: Subscription) => (
                    <tr key={sub.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--workspace-ink)]">
                        {planById(sub.plan_id) ? labels.planName(planById(sub.plan_id)) : `${t('subscription.plan_number')} #${sub.plan_id}`}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge tone={endedTrial(sub) ? 'danger' : sub.status === 'active' ? 'success' : sub.status === 'cancelled' || sub.status === 'expired' ? 'danger' : 'neutral'} className="px-2 font-semibold">
                          {endedTrial(sub) ? t('subscription.trialEnded') : labels.subscriptionStatus(sub.status)}
                        </StatusBadge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--workspace-muted)]">
                        {formatDate(sub.created_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--workspace-muted)]">
                        {formatDate(sub.current_period_end)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

