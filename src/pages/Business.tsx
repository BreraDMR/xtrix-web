import { useTranslation } from '../hooks/useTranslation'
import BookingEmbedCode from '../components/business/BookingEmbedCode'
import BookingLinkAddress from '../components/business/BookingLinkAddress'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LuCircleAlert, LuCircleCheck } from 'react-icons/lu'
import api from '../api/client'
import { apiErrorMessage, apiErrorStatus } from '../api/errors'
import BusinessForm from '../components/BusinessForm'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAuthStore } from '../store/authStore'
import { useLabels } from '../i18n/labels'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import type { BusinessOut, PublicBookingSettingsOut } from '../api/types'
import { effectiveAssistant } from '../i18n/assistant'
import Button from '../ui/Button'
import StatusBadge from '../ui/StatusBadge'
import Tabs from '../ui/Tabs'
import FeatureSwitches from '../components/business/FeatureSwitches'
import StripeConnectCard from '../components/business/StripeConnectCard'
import BankQrCard from '../components/business/BankQrCard'
import SalonApiCard from '../components/business/SalonApiCard'
import ChannelAccountsCard from '../components/business/ChannelAccountsCard'
import ChannelChainCard from '../components/business/ChannelChainCard'
import SalonsCard from '../components/business/SalonsCard'
import OwnersCard from '../components/business/OwnersCard'
import RolesCard from '../components/business/RolesCard'
import SharedClientsCard from '../components/business/SharedClientsCard'
import ClientFieldsCard from '../components/business/ClientFieldsCard'
import ResourcesCard from '../components/business/ResourcesCard'
import ClientTagsCard from '../components/business/ClientTagsCard'
import { useFeatureOn } from '../hooks/useFeatures'

export default function Business() {
  const fieldsOn = useFeatureOn('client_fields')
  const resourcesOn = useFeatureOn('resources')
  const { user } = useAuthStore()
  const { t } = useTranslation()
  const labels = useLabels()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | undefined>()
  const queryClient = useQueryClient()
  // ?tab=features opens the switches directly, so other screens can link there
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = searchParams.get('tab') === 'features' ? 'features' : 'profile'
  const businessTabs = [
    { id: 'profile', label: t('business.tabs.profile') },
    { id: 'features', label: t('business.tabs.features') },
  ] as const

  const { data: business, isLoading } = useQuery<BusinessOut | null>({
    queryKey: ['business', 'me'],
    queryFn: async () => {
      try {
        const { data } = await api.get('/businesses/me')
        return data
      } catch (error) {
        if (apiErrorStatus(error) === 404) {
          return null
        }
        throw error
      }
    },
    enabled: user?.role === 'admin' || user?.role === 'business_owner',
  })

  const handleSuccess = async () => {
    setShowForm(false)
    setEditingId(undefined)
    // a new business changes the user's business_id, and nearly every page depends on it -
    // refresh the stored user and drop all cached answers (they were fetched without a business)
    try {
      const { data } = await api.get('/users/me')
      const { token } = useAuthStore.getState()
      if (token) useAuthStore.getState().setAuth(token, data)
    } catch (error) {
      console.error('Failed to refresh the user after saving the business:', error)
    }
    queryClient.invalidateQueries()
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="page-title">{t('business.title')}</h1>
        {!showForm && !business && (user?.role === 'admin' || user?.role === 'business_owner') && (
          <Button
            onClick={() => {
              setEditingId(undefined)
              setShowForm(true)
            }}
          >
            {t('business.create')}
          </Button>
        )}
        {!showForm && business && tab === 'profile' && (
          <Button
            onClick={() => {
              setEditingId(business.id)
              setShowForm(true)
            }}
          >
            {t('business.edit')}
          </Button>
        )}
      </div>

      {showForm ? (
        <div className="ui-card p-6 rounded-lg">
          <BusinessForm
            businessId={editingId}
            onSuccess={handleSuccess}
            onCancel={() => {
              setShowForm(false)
              setEditingId(undefined)
            }}
          />
        </div>
      ) : business ? (
        <>
        <Tabs
          tabs={businessTabs}
          value={tab}
          onChange={id => setSearchParams(id === 'features' ? { tab: id } : {}, { replace: true })}
          label={t('business.tabs.label')}
        />
        {tab === 'features' ? <FeatureSwitches /> : (
        <div className="space-y-6">
          <div className="ui-card rounded-lg p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('business.name')}</label>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{business.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('business.type')}</label>
                <p className="text-gray-900 dark:text-gray-100">{labels.businessType(business.business_type)}</p>
              </div>
              {business.address && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('business.address')}</label>
                  <p className="text-gray-900 dark:text-gray-100">{business.address}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                {business.phone && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('clients.phone')}</label>
                    <p className="text-gray-900 dark:text-gray-100">{business.phone}</p>
                  </div>
                )}
                {business.email && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('clients.email')}</label>
                    <p className="text-gray-900 dark:text-gray-100">{business.email}</p>
                  </div>
                )}
              </div>
              {business.description && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('business.description')}</label>
                  <p className="text-gray-900 dark:text-gray-100">{business.description}</p>
                </div>
              )}
              <AssistantInfo business={business} />
            </div>
          </div>
          <PublicBookingCard salonName={business?.name ?? ''} />
          {user?.role === 'business_owner' && <StripeConnectCard />}
          {user?.role === 'business_owner' && <BankQrCard />}
          {user?.role === 'business_owner' && <SalonApiCard />}
          {user?.role === 'business_owner' && <ChannelAccountsCard />}
          {user?.role === 'business_owner' && <ChannelChainCard />}
          {user?.role === 'business_owner' && <SalonsCard />}
          {user?.role === 'business_owner' && <OwnersCard />}
          {user?.role === 'business_owner' && <RolesCard />}
          {user?.role === 'business_owner' && <SharedClientsCard />}
          {user?.role === 'business_owner' && fieldsOn && <ClientFieldsCard />}
          {user?.role === 'business_owner' && <ClientTagsCard />}
          {user?.role === 'business_owner' && resourcesOn && <ResourcesCard />}
        </div>
        )}
        </>
      ) : (
        <div className="ui-card rounded-lg p-6 text-center">
          <p className="text-gray-500 mb-4 dark:text-gray-400">{t('business.empty')}</p>
          <Button
            onClick={() => {
              setEditingId(undefined)
              setShowForm(true)
            }}
          >
            {t('business.create')}
          </Button>
        </div>
      )}
    </div>
  )
}

function AssistantInfo({ business }: { business: BusinessOut }) {
  const { t, locale } = useTranslation()
  const { name, gender, isDefault } = effectiveAssistant(business, locale)
  return (
    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <div>
        <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('business.assistantName')}</label>
        <p className="text-gray-900 dark:text-gray-100">{isDefault ? `${name} (${t('business.assistantDefault')})` : name}</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('business.assistantGender')}</label>
        <p className="text-gray-900 dark:text-gray-100">{t(`business.assistantGender.${gender}`)}</p>
      </div>
    </div>
  )
}

function PublicBookingCard({ salonName }: { salonName: string }) {
  const { t } = useTranslation()
  const currency = useBusinessCurrency()
  const queryClient = useQueryClient()
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const [depositType, setDepositType] = useState<'none' | 'fixed' | 'percentage'>('none')
  const [depositValue, setDepositValue] = useState('0')
  const [holdMinutes, setHoldMinutes] = useState('30')
  const [depositSaved, setDepositSaved] = useState(false)

  const settingsQuery = useQuery<PublicBookingSettingsOut>({
    queryKey: ['public-booking-settings'],
    queryFn: async () => {
      const { data } = await api.get('/businesses/me/public-booking')
      return data
    },
    retry: false,
  })

  const toggle = useMutation({
    mutationFn: async (isEnabled: boolean) => {
      const { data } = await api.put<PublicBookingSettingsOut>('/businesses/me/public-booking', {
        is_enabled: isEnabled,
      })
      return data
    },
    onSuccess: (data) => {
      queryClient.setQueryData<PublicBookingSettingsOut>(['public-booking-settings'], data)
      setCopied(false)
      setCopyError(false)
    },
  })

  const depositMutation = useMutation({
    mutationFn: async () => {
      const { data } = await api.put<PublicBookingSettingsOut>('/businesses/me/public-booking', {
        deposit_type: depositType,
        deposit_value: depositType === 'none' ? 0 : Number(depositValue),
        deposit_hold_minutes: Number(holdMinutes),
      })
      return data
    },
    onSuccess: (data) => {
      queryClient.setQueryData<PublicBookingSettingsOut>(['public-booking-settings'], data)
      setDepositSaved(true)
    },
  })

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const settings = settingsQuery.data

  useEffect(() => {
    if (!settings) return
    setDepositType(settings.deposit_type ?? 'none')
    setDepositValue(String(settings.deposit_value ?? 0))
    setHoldMinutes(String(settings.deposit_hold_minutes ?? 30))
  }, [settings])

  const depositNumber = Number(depositValue)
  const holdNumber = Number(holdMinutes)
  const depositValid = depositType === 'none'
    || (Number.isFinite(depositNumber)
      && (depositType === 'fixed'
        ? depositNumber > 0
        : depositNumber >= 1 && depositNumber <= 100))
  const holdValid = Number.isInteger(holdNumber) && holdNumber >= 5 && holdNumber <= 1440
  const publicUrl = settings ? `${window.location.origin}/booking/${settings.slug}` : ''
  const ready = Boolean(settings?.has_bookable_service && settings?.has_schedule)

  const copyLink = async () => {
    if (!publicUrl) return
    try {
      await navigator.clipboard.writeText(publicUrl)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  return (
    <section aria-labelledby="public-booking-title" className="ui-card rounded-lg p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="public-booking-title" className="text-lg font-semibold">
            {t('business.publicBooking.title')}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t('business.publicBooking.description')}</p>
        </div>
        {settings && (
          <Button
            role="switch"
            aria-checked={settings.is_enabled}
            disabled={toggle.isPending}
            onClick={() => toggle.mutate(!settings.is_enabled)}
            variant={settings.is_enabled ? 'danger' : 'primary'}
            className="shrink-0"
          >
            {toggle.isPending
              ? t('business.publicBooking.saving')
              : settings.is_enabled
                ? t('business.publicBooking.disable')
                : t('business.publicBooking.enable')}
          </Button>
        )}
      </div>

      {settingsQuery.isLoading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner />
        </div>
      ) : settingsQuery.isError ? (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-[color-mix(in_srgb,var(--tint-red-ink)_30%,transparent)] bg-[var(--tint-red)] p-4 text-sm text-[var(--tint-red-ink)]"
        >
          <p>{t('common.loadError')}</p>
          <button
            type="button"
            onClick={() => void settingsQuery.refetch()}
            className="mt-2 rounded-md border border-[color-mix(in_srgb,var(--tint-red-ink)_30%,transparent)] px-3 py-1.5 font-medium hover:bg-[var(--tint-red)]"
          >
            {t('common.retry')}
          </button>
        </div>
      ) : settings ? (
        <>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              readOnly
              value={publicUrl}
              aria-label={t('business.publicBooking.link')}
              onFocus={(event) => event.currentTarget.select()}
              className="min-w-0 flex-1 rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200"
            />
            <button
              type="button"
              onClick={() => void copyLink()}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              {copied ? t('business.publicBooking.copied') : t('business.publicBooking.copy')}
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? t('business.publicBooking.copied') : ''}
          </span>
          {copyError && (
            <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">
              {t('business.publicBooking.copyError')}
            </p>
          )}
          <BookingLinkAddress
            slug={settings.slug}
            onSaved={(data) => {
              // the link, the embed code and the gift links all read these settings
              queryClient.setQueryData<PublicBookingSettingsOut>(['public-booking-settings'], data)
              setCopied(false)
              setCopyError(false)
            }}
          />

          <p className="mt-4"><StatusBadge tone={settings.is_enabled ? 'success' : 'neutral'} className="px-3 py-1">
            {settings.is_enabled ? t('business.publicBooking.enabled') : t('business.publicBooking.disabled')}
          </StatusBadge></p>
          {!settings.is_enabled && (
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{t('business.publicBooking.disabledHint')}</p>
          )}
          <BookingEmbedCode slug={settings.slug} salonName={salonName} />

          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-start gap-2">
              {settings.has_bookable_service ? (
                <LuCircleCheck className="h-5 w-5 shrink-0 text-[var(--tint-green-ink)]" aria-hidden="true" />
              ) : (
                <LuCircleAlert className="h-5 w-5 shrink-0 text-[var(--tint-amber-ink)]" aria-hidden="true" />
              )}
              {/* text and link wrap next to the icon instead of dropping below it on a phone */}
              <span className="min-w-0">
                <span className={settings.has_bookable_service ? '' : 'text-[var(--tint-amber-ink)]'}>
                  {t(
                    settings.has_bookable_service
                      ? 'business.publicBooking.servicesReady'
                      : 'business.publicBooking.servicesMissing',
                  )}
                </span>
                {!settings.has_bookable_service && (
                  <>
                    {' '}
                    <Link to="/app/services" className="text-[var(--workspace-accent)] hover:underline">
                      {t('business.publicBooking.setupServices')}
                    </Link>
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              {settings.has_schedule ? (
                <LuCircleCheck className="h-5 w-5 shrink-0 text-[var(--tint-green-ink)]" aria-hidden="true" />
              ) : (
                <LuCircleAlert className="h-5 w-5 shrink-0 text-[var(--tint-amber-ink)]" aria-hidden="true" />
              )}
              {/* text and link wrap next to the icon instead of dropping below it on a phone */}
              <span className="min-w-0">
                <span className={settings.has_schedule ? '' : 'text-[var(--tint-amber-ink)]'}>
                  {t(
                    settings.has_schedule
                      ? 'business.publicBooking.scheduleReady'
                      : 'business.publicBooking.scheduleMissing',
                  )}
                </span>
                {!settings.has_schedule && (
                  <>
                    {' '}
                    <Link to="/app/schedules" className="text-[var(--workspace-accent)] hover:underline">
                      {t('business.publicBooking.setupSchedule')}
                    </Link>
                  </>
                )}
              </span>
            </li>
          </ul>

          <p
            className={`mt-3 text-sm font-medium ${
              ready ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-amber-ink)]'
            }`}
          >
            {ready ? t('business.publicBooking.ready') : t('business.publicBooking.notReady')}
          </p>
          {settings.is_enabled && !ready && (
            <p className="mt-1 text-sm text-[var(--tint-amber-ink)]">
              {t('business.publicBooking.enabledNotReady')}
            </p>
          )}

          <div className="mt-6 border-t border-gray-100 pt-4 dark:border-gray-700">
            <h3 className="text-base font-semibold">{t('business.publicBooking.depositTitle')}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t('business.publicBooking.depositHint')}
            </p>
            {!settings.payments_available && (
              <p className="mt-2 rounded-md bg-[var(--tint-amber)] p-3 text-sm text-[var(--tint-amber-ink)]">
                {t('business.publicBooking.depositUnavailable')}
              </p>
            )}

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <label className="block text-sm font-medium">
                {t('business.publicBooking.depositType')}
                <select
                  value={depositType}
                  onChange={(event) => {
                    setDepositType(event.target.value as 'none' | 'fixed' | 'percentage')
                    setDepositSaved(false)
                  }}
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700"
                >
                  <option value="none">{t('business.publicBooking.depositNone')}</option>
                  <option value="fixed">{t('business.publicBooking.depositFixed')}</option>
                  <option value="percentage">{t('business.publicBooking.depositPercentage')}</option>
                </select>
              </label>

              {depositType !== 'none' && (
                <label className="block text-sm font-medium">
                  {t('business.publicBooking.depositValue')}
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="number"
                      min={depositType === 'fixed' ? 0.01 : 1}
                      max={depositType === 'percentage' ? 100 : undefined}
                      step={depositType === 'fixed' ? 0.01 : 1}
                      value={depositValue}
                      onChange={(event) => {
                        setDepositValue(event.target.value)
                        setDepositSaved(false)
                      }}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700"
                    />
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {depositType === 'percentage' ? '%' : currency}
                    </span>
                  </div>
                </label>
              )}

              <label className="block text-sm font-medium">
                {t('business.publicBooking.depositHold')}
                <input
                  type="number"
                  min={5}
                  max={1440}
                  step={1}
                  value={holdMinutes}
                  onChange={(event) => {
                    setHoldMinutes(event.target.value)
                    setDepositSaved(false)
                  }}
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700"
                />
              </label>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                disabled={depositMutation.isPending || !depositValid || !holdValid}
                onClick={() => depositMutation.mutate()}
              >
                {depositMutation.isPending
                  ? t('business.publicBooking.depositSaving')
                  : t('business.publicBooking.depositSave')}
              </Button>
              {depositSaved && (
                <span role="status" className="text-sm text-[var(--tint-green-ink)]">
                  {t('business.publicBooking.depositSaved')}
                </span>
              )}
              {(!depositValid || !holdValid) && (
                <span className="text-sm text-[var(--tint-amber-ink)]">
                  {t('business.publicBooking.depositInvalid')}
                </span>
              )}
            </div>
            {depositMutation.isError && (
              <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">
                {apiErrorMessage(depositMutation.error, t('business.publicBooking.depositInvalid'))}
              </p>
            )}
          </div>

          {toggle.isError && (
            <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">
              {apiErrorMessage(toggle.error, t('business.publicBooking.saveError'))}
            </p>
          )}
        </>
      ) : null}
    </section>
  )
}
