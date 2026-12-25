import { fetchAllServices } from '../api/services'
import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import LoadingSpinner from '../components/LoadingSpinner'
import QueryError from '../components/QueryError'
import TablePagination from '../components/TablePagination'
import { INTL_LOCALE } from '../components/booking/intl'
import { useMyPermissions } from '../hooks/useMyPermissions'
import { useTranslation } from '../hooks/useTranslation'
import { useAuthStore } from '../store/authStore'
import type { TranslationKey } from '../i18n/translations'
import type { Schema, ServiceOut, WaitlistEntryOut, WaitlistPage } from '../api/types'
import StatusBadge, { type StatusTone } from '../ui/StatusBadge'
import type { Locale } from '../store/localeStore'

const STATUS_KEYS: Record<string, TranslationKey> = {
  active: 'waitlist.status.active',
  cancelled: 'waitlist.status.cancelled',
  fulfilled: 'waitlist.status.fulfilled',
  pending: 'waitlist.offer.pending',
  accepted: 'waitlist.offer.accepted',
  declined: 'waitlist.offer.declined',
  expired: 'waitlist.offer.expired',
  conflict: 'waitlist.offer.conflict',
}

const TIME_KEYS: Record<string, TranslationKey> = {
  any: 'booking.waitlist.timeAny',
  morning: 'booking.waitlist.timeMorning',
  afternoon: 'booking.waitlist.timeAfternoon',
  evening: 'booking.waitlist.timeEvening',
}

const STATUS_TONE: Record<string, StatusTone> = {
  active: 'success',
  fulfilled: 'accent',
  cancelled: 'neutral',
  pending: 'warning',
  accepted: 'success',
  declined: 'neutral',
  expired: 'neutral',
  conflict: 'danger',
}

function formatDateTime(value: string, locale: Locale, timeZone?: string) {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone,
  }).format(new Date(value))
}

function formatDateRange(entry: WaitlistEntryOut, locale: Locale) {
  const formatter = new Intl.DateTimeFormat(INTL_LOCALE[locale], { dateStyle: 'medium', timeZone: 'UTC' })
  const from = formatter.format(new Date(`${entry.preferred_date_from}T00:00:00Z`))
  if (!entry.preferred_date_to) return from
  const to = formatter.format(new Date(`${entry.preferred_date_to}T00:00:00Z`))
  return `${from} – ${to}`
}

export default function Waitlist() {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  // W61: staff reach this screen through a role; "visits: view" reads the requests, only "edit" closes them
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const myPermissions = useMyPermissions(user?.id, isStaff).data
  const canClose = !isStaff || myPermissions?.sections.visits === 'edit'

  const [status, setStatus] = useState('active')
  const [serviceId, setServiceId] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(20)
  const [actionError, setActionError] = useState<unknown>(null)

  // offers go out only through the salon's notifications (WAIT 19.11); those who can see the switch learn it's off
  const notificationsQuery = useQuery<Schema<'NotificationSettingsOut'>>({
    queryKey: ['notification-settings'],
    queryFn: async ({ signal }) => (await api.get('/businesses/me/notification-settings', { signal })).data,
    retry: false,
  })
  const offersOff = !!notificationsQuery.data
    && (!notificationsQuery.data.is_enabled || !notificationsQuery.data.provider_ready)

  const servicesQuery = useQuery<ServiceOut[]>({
    queryKey: ['services'],
    queryFn: ({ signal }) => fetchAllServices(signal),
  })

  const filters = useMemo(
    () => ({
      status: status || undefined,
      service_id: serviceId || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
    }),
    [status, serviceId, dateFrom, dateTo],
  )

  const listQuery = useQuery<WaitlistPage>({
    queryKey: ['waitlist', filters, page, perPage],
    queryFn: async () => {
      const { data } = await api.get<WaitlistPage>('/waitlist', {
        params: { ...filters, page, per_page: perPage },
      })
      return data
    },
    retry: false,
  })

  const cancelEntry = useMutation({
    mutationFn: async (entryId: number) => {
      const { data } = await api.post<WaitlistEntryOut>(`/waitlist/${entryId}/cancel`)
      return data
    },
    onSuccess: () => {
      setActionError(null)
      void queryClient.invalidateQueries({ queryKey: ['waitlist'] })
    },
    onError: (error) => setActionError(error),
  })

  const resetPage = () => setPage(1)
  const selectClass =
    'rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100'
  const items = listQuery.data?.items ?? []

  return (
    <div className="space-y-5">
      <header>
        <h1 className="page-title">{t('waitlist.title')}</h1>
        <p className="page-subtitle">{t('waitlist.subtitle')}</p>
      </header>

      {offersOff && (
        <div role="alert" className="rounded-lg border border-[color-mix(in_srgb,var(--tint-amber-ink)_40%,transparent)] bg-[var(--tint-amber)] p-3 text-sm text-[var(--tint-amber-ink)]">
          <p>{t('waitlist.offersOff')}</p>
          <Link to="/app/notifications" className="mt-1 inline-block font-medium underline">{t('waitlist.offersOffLink')}</Link>
        </div>
      )}

      <section className="ui-card rounded-xl p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-sm">
            <span className="mb-1 block font-medium">{t('waitlist.filter.status')}</span>
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value)
                resetPage()
              }}
              className={`w-full ${selectClass}`}
            >
              <option value="">{t('waitlist.status.all')}</option>
              <option value="active">{t('waitlist.status.active')}</option>
              <option value="fulfilled">{t('waitlist.status.fulfilled')}</option>
              <option value="cancelled">{t('waitlist.status.cancelled')}</option>
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">{t('waitlist.filter.service')}</span>
            <select
              disabled={servicesQuery.isLoading || servicesQuery.isError}
              value={serviceId}
              onChange={(event) => {
                setServiceId(event.target.value)
                resetPage()
              }}
              className={`w-full ${selectClass}`}
            >
              <option value="">{t('waitlist.filter.anyService')}</option>
              {(servicesQuery.data ?? []).map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">{t('waitlist.filter.dateFrom')}</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(event) => {
                setDateFrom(event.target.value)
                resetPage()
              }}
              className={`w-full ${selectClass}`}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">{t('waitlist.filter.dateTo')}</span>
            <input
              type="date"
              value={dateTo}
              onChange={(event) => {
                setDateTo(event.target.value)
                resetPage()
              }}
              className={`w-full ${selectClass}`}
            />
          </label>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => {
                setStatus('active')
                setServiceId('')
                setDateFrom('')
                setDateTo('')
                resetPage()
              }}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              {t('waitlist.filter.reset')}
            </button>
          </div>
        </div>
      </section>

      {actionError != null && (
        <div role="alert" className="rounded-lg border border-[color-mix(in_srgb,var(--tint-red-ink)_30%,transparent)] bg-[var(--tint-red)] p-3 text-sm text-[var(--tint-red-ink)]">
          {apiErrorMessage(actionError, t('common.error'))}
        </div>
      )}

      {servicesQuery.isError && <QueryError retry={servicesQuery.refetch} error={servicesQuery.error} />}
      {listQuery.isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : listQuery.isError ? (
        <QueryError retry={listQuery.refetch} error={listQuery.error} />
      ) : items.length === 0 ? (
        <div className="ui-card rounded-xl p-8 text-center text-sm text-slate-500 dark:text-gray-400">
          {t('waitlist.empty')}
        </div>
      ) : (
        <div className="ui-card overflow-hidden rounded-xl">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-gray-700">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 dark:bg-gray-900 dark:text-gray-400">
                <tr>
                  <th className="px-4 py-3 font-medium">{t('waitlist.table.guest')}</th>
                  <th className="px-4 py-3 font-medium">{t('waitlist.table.preferences')}</th>
                  <th className="px-4 py-3 font-medium">{t('waitlist.table.offer')}</th>
                  <th className="px-4 py-3 font-medium">{t('waitlist.table.created')}</th>
                  <th className="px-4 py-3 text-right font-medium">{t('waitlist.table.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-gray-700">
                {items.map((entry) => (
                  <tr key={entry.id} className="align-top">
                    <td className="px-4 py-3">
                      <p className="font-medium">{entry.full_name}</p>
                      {entry.email && (
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-gray-400">{entry.email}</p>
                      )}
                      {entry.phone && (
                        <p className="text-xs text-slate-500 dark:text-gray-400">{entry.phone}</p>
                      )}
                      <StatusBadge tone={STATUS_TONE[entry.status] ?? 'neutral'} className="mt-2 px-2">
                        {t(STATUS_KEYS[entry.status] ?? 'waitlist.status.cancelled')}
                      </StatusBadge>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{entry.service_name}</p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-gray-400">
                        {entry.specialist_name || t('booking.anyMaster')}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                        {formatDateRange(entry, locale)} · {t(TIME_KEYS[entry.time_preference] ?? 'booking.waitlist.timeAny')}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      {entry.latest_offer ? (
                        <>
                          <StatusBadge tone={STATUS_TONE[entry.latest_offer.status] ?? 'neutral'} className="px-2">
                            {t(STATUS_KEYS[entry.latest_offer.status] ?? 'waitlist.offer.expired')}
                          </StatusBadge>
                          <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                            {formatDateTime(entry.latest_offer.start, locale)}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-gray-400">
                            {t('waitlist.table.expires')}: {formatDateTime(entry.latest_offer.expires_at, locale)}
                          </p>
                        </>
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-gray-500">{t('waitlist.table.noOffer')}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-gray-400">
                      {formatDateTime(entry.created_at, locale)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {entry.status === 'active' && canClose && (
                        <button
                          type="button"
                          disabled={cancelEntry.isPending}
                          onClick={() => {
                            if (window.confirm(t('waitlist.cancelConfirm'))) {
                              cancelEntry.mutate(entry.id)
                            }
                          }}
                          className="rounded-md border border-[color-mix(in_srgb,var(--tint-red-ink)_30%,transparent)] px-3 py-1.5 text-xs font-medium text-[var(--tint-red-ink)] hover:bg-[var(--tint-red)] disabled:opacity-50"
                        >
                          {t('waitlist.cancel')}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination
            currentPage={page}
            totalPages={listQuery.data?.pages ?? 1}
            totalItems={listQuery.data?.total ?? 0}
            perPage={perPage}
            onPageChange={setPage}
            onPerPageChange={(value) => {
              setPerPage(value)
              setPage(1)
            }}
          />
        </div>
      )}
    </div>
  )
}
