import { useEffect, useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LuCircleAlert, LuCircleCheck } from 'react-icons/lu'
import api from '../api/client'
import { apiErrorMessage, apiErrorStatus } from '../api/errors'
import LoadingSpinner from '../components/LoadingSpinner'
import QueryError from '../components/QueryError'
import DeliveryLog from '../components/notifications/DeliveryLog'
import MessageTemplatesCard from '../components/notifications/MessageTemplatesCard'
import ReviewsCard from '../components/notifications/ReviewsCard'
import Input from '../ui/Input'
import Select from '../ui/Select'
import { useMyBusiness } from '../hooks/useMyBusiness'
import { useTranslation } from '../hooks/useTranslation'
import type {
  NotificationSettingsOut,
  NotificationSettingsUpdate,
  NotificationTestOut,
} from '../api/types'
import Button from '../ui/Button'
import { useFeatureOn } from '../hooks/useFeatures'
import { useMyPermissions } from '../hooks/useMyPermissions'
import { useAuthStore } from '../store/authStore'

const SETTINGS_KEY = ['notification-settings']

// per-salon switches for single message types, on top of the main switch
type MessageSwitch = 'crm_visit_messages_enabled' | 'birthday_greetings_enabled' | 'visit_followups_enabled'
  | 'review_requests_enabled'
type Switches = Record<MessageSwitch, boolean>

const MESSAGE_TYPES = [
  { key: 'crm_visit_messages_enabled', label: 'notifications.crmVisits', hint: 'notifications.crmVisitsHint' },
  { key: 'birthday_greetings_enabled', label: 'notifications.birthday', hint: 'notifications.birthdayHint' },
  { key: 'visit_followups_enabled', label: 'notifications.followup', hint: 'notifications.followupHint' },
  { key: 'review_requests_enabled', label: 'notifications.reviews', hint: 'notifications.reviewsHint' },
] as const

const DEFAULT_SWITCHES: Switches = {
  crm_visit_messages_enabled: true,
  birthday_greetings_enabled: false,
  visit_followups_enabled: false,
  review_requests_enabled: false,
}

type Level = 'none' | 'view' | 'edit'
const level = (value: string | undefined): Level => (value === 'view' || value === 'edit' ? value : 'none')

export default function NotificationSettings() {
  const reviewsOn = useFeatureOn('reviews')
  const { t } = useTranslation()
  const { user } = useAuthStore()
  // W50: staff see what their role opens - settings follow "settings", texts and the log follow "campaigns"
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const permissions = useMyPermissions(user?.id, isStaff)
  const byRole = (section: string): Level => (permissions.data?.role ? level(permissions.data.sections[section]) : 'none')
  const settingsLevel: Level = isStaff ? byRole('settings') : 'edit'
  const campaignsLevel: Level = isStaff ? byRole('campaigns') : 'edit'

  if (isStaff && permissions.isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }
  if (settingsLevel === 'none' && campaignsLevel === 'none') {
    return (
      <div className="rounded-lg border border-[color-mix(in_srgb,var(--tint-amber-ink)_30%,transparent)] bg-[var(--tint-amber)] p-6 text-[var(--tint-amber-ink)]">
        {t('notifications.noAccess')}
      </div>
    )
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="page-title">{t('notifications.title')}</h1>
        <p className="page-subtitle">
          {t('notifications.description')}
        </p>
      </div>

      {settingsLevel !== 'none' && <SettingsCards readOnly={settingsLevel === 'view'} />}

      {campaignsLevel !== 'none' && <MessageTemplatesCard readOnly={campaignsLevel === 'view'} />}

      {/* reviews stay the owner's */}
      {!isStaff && reviewsOn && <ReviewsCard />}

      {campaignsLevel !== 'none' && <DeliveryLog readOnly={campaignsLevel === 'view'} />}
    </div>
  )
}

function SettingsCards({ readOnly }: { readOnly: boolean }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { data: business } = useMyBusiness()
  const [enabled, setEnabled] = useState(false)
  const [channel, setChannel] = useState('email')
  const [reminderTime, setReminderTime] = useState('10:00')
  // R18: "24, 2" - a reminder 24 h and 2 h before; empty - the one the day before at reminderTime
  const [offsets, setOffsets] = useState('')
  const [savedOffsets, setSavedOffsets] = useState<number[] | null>(null)
  const [switches, setSwitches] = useState<Switches>(DEFAULT_SWITCHES)
  const [googleReviewUrl, setGoogleReviewUrl] = useState('')

  const settingsQuery = useQuery<NotificationSettingsOut>({
    queryKey: SETTINGS_KEY,
    queryFn: async () => {
      const { data } = await api.get('/businesses/me/notification-settings')
      return data
    },
    retry: false,
  })

  useEffect(() => {
    const data = settingsQuery.data
    if (!data) return
    setChannel(data.channel)
    setReminderTime(data.reminder_time)
    setOffsets((data.reminder_hours_before ?? []).join(', '))
    setSavedOffsets(data.reminder_hours_before ?? null)
    setEnabled(data.is_enabled)
    setSwitches({
      crm_visit_messages_enabled: data.crm_visit_messages_enabled,
      birthday_greetings_enabled: data.birthday_greetings_enabled,
      visit_followups_enabled: data.visit_followups_enabled,
      review_requests_enabled: data.review_requests_enabled,
    })
    setGoogleReviewUrl(data.google_review_url ?? '')
  }, [settingsQuery.data])

  const save = useMutation({
    mutationFn: async (payload: NotificationSettingsUpdate) => {
      const { data } = await api.put<NotificationSettingsOut>(
        '/businesses/me/notification-settings',
        payload,
      )
      return data
    },
    onSuccess: (data) => {
      queryClient.setQueryData(SETTINGS_KEY, data)
    },
  })

  const test = useMutation({
    mutationFn: async () => {
      const { data } = await api.post<NotificationTestOut>(
        '/businesses/me/notification-settings/test',
      )
      return data
    },
  })

  if (settingsQuery.isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (settingsQuery.isError) {
    const status = apiErrorStatus(settingsQuery.error)
    if (status === 403 || status === 404) {
      return (
        <div className="rounded-lg border border-[color-mix(in_srgb,var(--tint-amber-ink)_30%,transparent)] bg-[var(--tint-amber)] p-6 text-[var(--tint-amber-ink)]">
          {status === 404 ? t('notifications.businessRequired') : t('notifications.noAccess')}
        </div>
      )
    }
    return <QueryError retry={settingsQuery.refetch} />
  }

  const settings = settingsQuery.data
  if (!settings) return null

  const available = settings.available_channels
  const providerReady = settings.provider_ready
  const canEnable = enabled || providerReady
  const channels = Array.from(new Set([...available, channel]))
  const channelLabel = (value: string) =>
    value === 'email' ? 'Email' : value.charAt(0).toUpperCase() + value.slice(1)

  const parsedOffsets = parseOffsets(offsets)
  const offsetsChanged = parsedOffsets !== undefined
    && JSON.stringify(parsedOffsets) !== JSON.stringify(savedOffsets)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!reminderTime || parsedOffsets === undefined) return
    save.mutate({ channel, reminder_time: reminderTime, is_enabled: enabled, ...switches,
      google_review_url: googleReviewUrl.trim(),
      ...(offsetsChanged ? { reminder_hours_before: parsedOffsets } : {}) })
  }

  return (
    <>
      <section
        aria-labelledby="notification-provider-title"
        className="ui-card rounded-lg p-6"
      >
        <h2 id="notification-provider-title" className="text-lg font-semibold">
          {t('notifications.channel')}
        </h2>
        <div className="mt-3 flex items-start gap-2 text-sm">
          {providerReady ? (
            <LuCircleCheck className="h-5 w-5 shrink-0 text-[var(--tint-green-ink)]" aria-hidden="true" />
          ) : (
            <LuCircleAlert
              className="h-5 w-5 shrink-0 text-[var(--tint-amber-ink)]"
              aria-hidden="true"
            />
          )}
          <div>
            <p
              className={
                providerReady
                  ? 'font-medium text-[var(--tint-green-ink)]'
                  : 'font-medium text-[var(--tint-amber-ink)]'
              }
            >
              {providerReady
                ? t('notifications.providerReady')
                : t('notifications.providerNotReady')}
            </p>
            {!providerReady && (
              <p className="mt-1 text-gray-500 dark:text-gray-400">
                {t('notifications.providerNotReadyHint')}
              </p>
            )}
          </div>
        </div>

        <form className="mt-5" onSubmit={submit}>
          {/* a role that only lets them look: everything visible, nothing to change */}
          <fieldset disabled={readOnly} className="space-y-5">
            <div>
              <label htmlFor="notification-channel" className="mb-1 block text-sm font-medium">
                {t('notifications.channel')}
              </label>
              <Select
                id="notification-channel"
                value={channel}
                disabled={available.length === 0}
                onChange={(event) => {
                  save.reset()
                  setChannel(event.target.value)
                }}
              >
                {channels.map((value) => (
                  <option key={value} value={value}>
                    {channelLabel(value)}
                    {available.includes(value)
                      ? ''
                      : ` (${t('notifications.channelNotConnected')})`}
                  </option>
                ))}
              </Select>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t('notifications.channelHint')}
              </p>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-3 rounded-md border border-gray-200 p-4 dark:border-gray-700">
              <div className="min-w-0">
                <p className="text-sm font-medium">{t('notifications.enabled')}</p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {t('notifications.enabledHint')}
                </p>
                {!providerReady && !enabled && (
                  <p className="mt-1 text-xs text-[var(--tint-amber-ink)]">
                    {t('notifications.providerNotReadyHint')}
                  </p>
                )}
              </div>
              <Button
                role="switch"
                aria-checked={enabled}
                aria-label={t('notifications.enabled')}
                disabled={!canEnable || save.isPending}
                onClick={() => {
                  save.reset()
                  setEnabled((value) => !value)
                }}
                variant={enabled ? 'danger' : 'primary'}
                className="shrink-0"
              >
                {enabled ? t('notifications.disable') : t('notifications.enable')}
              </Button>
            </div>

            <fieldset className="space-y-4 rounded-md border border-gray-200 p-4 dark:border-gray-700">
              <legend className="px-1 text-sm font-medium">{t('notifications.typesTitle')}</legend>
              {MESSAGE_TYPES.map(({ key, label, hint }) => (
                <div key={key} className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-[12rem] flex-1">
                    <label htmlFor={`notification-${key}`} className="block text-sm font-medium">
                      {t(label)}
                    </label>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t(hint)}</p>
                  </div>
                  <Select
                    id={`notification-${key}`}
                    value={switches[key] ? 'on' : 'off'}
                    disabled={save.isPending}
                    onChange={(event) => {
                      save.reset()
                      setSwitches((value) => ({ ...value, [key]: event.target.value === 'on' }))
                    }}
                    className="w-40 shrink-0"
                  >
                    <option value="on">{t('notifications.typeOn')}</option>
                    <option value="off">{t('notifications.typeOff')}</option>
                  </Select>
                </div>
              ))}
              <div>
                <label htmlFor="notification-google-review-url" className="block text-sm font-medium">
                  {t('notifications.googleReviewUrl')}
                </label>
                <Input
                  id="notification-google-review-url"
                  type="url"
                  inputMode="url"
                  maxLength={500}
                  placeholder="https://g.page/r/…/review"
                  value={googleReviewUrl}
                  disabled={save.isPending}
                  onChange={(event) => {
                    save.reset()
                    setGoogleReviewUrl(event.target.value)
                  }}
                />
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t('notifications.googleReviewUrlHint')}</p>
              </div>
            </fieldset>

            <div>
              <label htmlFor="notification-reminder-time" className="mb-1 block text-sm font-medium">
                {t('notifications.reminderTime')}
              </label>
              <Input
                id="notification-reminder-time"
                type="time"
                value={reminderTime}
                required
                onChange={(event) => {
                  save.reset()
                  setReminderTime(event.target.value)
                }}
                className="max-w-xs"
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t('notifications.reminderTimeHint')}{' '}
                {business?.timezone ? `${t('notifications.timezone')}: ${business.timezone}` : ''}
              </p>
            </div>

            <div>
              <label htmlFor="notification-reminder-offsets" className="mb-1 block text-sm font-medium">
                {t('notifications.reminderOffsets')}
              </label>
              <Input
                id="notification-reminder-offsets"
                inputMode="numeric"
                placeholder="24, 2"
                value={offsets}
                aria-invalid={parsedOffsets === undefined}
                aria-describedby="notification-reminder-offsets-hint"
                onChange={(event) => {
                  save.reset()
                  setOffsets(event.target.value)
                }}
                className="max-w-xs"
              />
              <p id="notification-reminder-offsets-hint"
                className={`mt-1 text-xs ${parsedOffsets === undefined ? 'text-[var(--tint-red-ink)]' : 'text-gray-500 dark:text-gray-400'}`}>
                {parsedOffsets === undefined ? t('notifications.reminderOffsetsInvalid') : t('notifications.reminderOffsetsHint')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                disabled={save.isPending || !reminderTime || parsedOffsets === undefined || (enabled && !providerReady)}
              >
                {save.isPending ? t('common.saving') : t('common.save')}
              </Button>
              <span role="status" aria-live="polite" className="text-sm text-[var(--tint-green-ink)]">
                {save.isSuccess ? t('notifications.saved') : ''}
              </span>
            </div>
            {save.isError && (
              <p role="alert" className="text-sm text-[var(--tint-red-ink)]">
                {apiErrorMessage(save.error, t('notifications.saveError'))}
              </p>
            )}
          </fieldset>
        </form>
      </section>

      {!readOnly && <section
        aria-labelledby="notification-test-title"
        className="ui-card rounded-lg p-6"
      >
        <h2 id="notification-test-title" className="text-lg font-semibold">
          {t('notifications.testTitle')}
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {t('notifications.testDescription')}
        </p>
        <button
          type="button"
          disabled={test.isPending}
          onClick={() => test.mutate()}
          className="mt-4 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-60 dark:border-gray-600 dark:hover:bg-gray-700"
        >
          {test.isPending ? t('notifications.testRunning') : t('notifications.testRun')}
        </button>
        {test.isError && (
          <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">
            {apiErrorMessage(test.error, t('notifications.testError'))}
          </p>
        )}
        {test.data && (
          <div className="mt-4 rounded-md border border-[color-mix(in_srgb,var(--tint-green-ink)_30%,transparent)] bg-[var(--tint-green)] p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-[var(--tint-green-ink)]">
              <LuCircleCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              {test.data.status === 'captured'
                ? t('notifications.testCaptured')
                : test.data.status}
            </p>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-gray-500 dark:text-gray-400">{t('notifications.testStatus')}</dt>
                <dd>{test.data.status}</dd>
              </div>
              <div>
                <dt className="text-gray-500 dark:text-gray-400">{t('notifications.testProvider')}</dt>
                <dd>{test.data.provider}</dd>
              </div>
              <div>
                <dt className="text-gray-500 dark:text-gray-400">{t('notifications.testRecipient')}</dt>
                <dd>{test.data.recipient}</dd>
              </div>
              <div>
                <dt className="text-gray-500 dark:text-gray-400">{t('notifications.testSubject')}</dt>
                <dd>{test.data.subject}</dd>
              </div>
            </dl>
            <p className="mt-3 text-gray-500 dark:text-gray-400">{t('notifications.testPreview')}</p>
            <pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded bg-white p-3 text-sm text-gray-800 dark:bg-gray-900 dark:text-gray-200">
              {test.data.preview}
            </pre>
          </div>
        )}
      </section>}
    </>
  )
}


/** "24, 2" -> [24, 2] (largest first); "" -> null; anything the api would refuse -> undefined. */
function parseOffsets(text: string): number[] | null | undefined {
  const parts = text.split(/[\s,;]+/).filter(Boolean)
  if (parts.length === 0) return null
  if (parts.length > 3 || parts.some(part => !/^\d+$/.test(part))) return undefined
  const hours = parts.map(Number)
  if (hours.some(h => h < 1 || h > 168) || new Set(hours).size !== hours.length) return undefined
  return hours.sort((a, b) => b - a)
}
