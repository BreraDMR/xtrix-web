import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'react-router-dom'

import api from '../../api/client'
import { apiErrorStatus, isSalonPaused, pausedSalon } from '../../api/errors'
import PublicShell from '../../components/public/PublicShell'
import { outsideLink, useEmbedded } from '../../components/public/embed'
import SalonPaused from '../../components/public/SalonPaused'
import LoadingSpinner from '../../components/LoadingSpinner'
import BookingSummary from '../../components/booking/BookingSummary'
import DepositStep from '../../components/booking/DepositStep'
import ContactStep from '../../components/booking/ContactStep'
import ServiceStep from '../../components/booking/ServiceStep'
import { chainMinutes } from '../../utils/chainLayout'
import ChainStaffStep from '../../components/booking/ChainStaffStep'
import StaffStep from '../../components/booking/StaffStep'
import TimeStep from '../../components/booking/TimeStep'
import WaitlistForm from '../../components/booking/WaitlistForm'
import { INTL_LOCALE } from '../../components/booking/intl'
import type { ContactDetails } from '../../components/booking/types'
import { useTranslation } from '../../hooks/useTranslation'
import { useLabels } from '../../i18n/labels'
import type {
  PublicBookingCreate,
  PublicBookingOut,
  PublicBusinessOut,
  PublicServiceOut,
  PublicSlotOut,
  PublicSlotsOut,
  PublicStaffOut,
} from '../../api/types'
import SaveToCabinet from '../../components/visitor/SaveToCabinet'
import { formatCurrency, type Currency } from '../../utils/currency'
import { linkUtm, reportFunnelStep, type FunnelStep } from './funnel'
import SalonTrackingConsent from '../../components/public/SalonTrackingConsent'
import { trackBooking } from '../../components/public/salonTrackers'
import StatusBadge from '../../ui/StatusBadge'

type BookingStep = 'service' | 'staff' | 'time' | 'waitlist' | 'contact' | 'summary' | 'done'

const EMPTY_DETAILS: ContactDetails = {
  fullName: '',
  phone: '',
  email: '',
  marketingConsent: false,
  processingConsent: false,
}

function newRequestId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `bk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

function salonDate(timeZone: string, offsetDays: number): string {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() + offsetDays)
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ''
  return `${part('year')}-${part('month')}-${part('day')}`
}

function PublicFrame({ children }: { children: ReactNode }) {
  const { t } = useTranslation()
  return <PublicShell title={t('booking.title')}>{children}</PublicShell>
}

function Unavailable() {
  const { t } = useTranslation()
  return (
    <PublicFrame>
      <section className="ui-card p-8 text-center">
        <h1 className="text-xl font-semibold">{t('booking.unavailableTitle')}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[var(--workspace-muted)]">{t('booking.unavailableText')}</p>
      </section>
    </PublicFrame>
  )
}

function LoadError({ retry }: { retry: () => unknown }) {
  const { t } = useTranslation()
  return (
    <PublicFrame>
      <section role="alert" className="rounded-2xl border border-transparent bg-[var(--tint-red)] p-6 text-[var(--tint-red-ink)]">
        <p>{t('common.loadError')}</p>
        <button
          type="button"
          onClick={() => void retry()}
          className="mt-3 ui-button ui-button-danger"
        >
          {t('common.retry')}
        </button>
      </section>
    </PublicFrame>
  )
}

function BookingSuccess({ booking, onNew }: { booking: PublicBookingOut; onNew: () => void }) {
  const { t, locale } = useTranslation()
  // the manage page refuses frames, so from the widget it opens in a new tab
  const embedded = useEmbedded()
  const dateTime = new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: booking.timezone,
  }).format(new Date(booking.start))
  const timeFormatter = new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: booking.timezone,
  })
  const items = booking.items ?? []
  const payment = booking.payment ?? null

  return (
    <section className="mt-6 ui-card p-6 sm:p-8">
      <h2 className="text-xl font-semibold">
        {payment ? t('booking.heldTitle') : t('booking.successTitle')}
      </h2>
      <p className="mt-2 text-sm text-[var(--workspace-muted)]">
        {t(payment ? 'booking.heldText' : booking.confirmation_email ? 'booking.successTextEmail' : 'booking.successText')}
      </p>

      <dl className="mt-5 divide-y divide-[var(--workspace-line)] text-sm">
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.bookingNumber')}</dt>
          <dd className="text-right font-semibold">#{booking.id}</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.service')}</dt>
          {items.length > 1 ? (
            <dd className="text-right font-medium">
              <ol className="space-y-1">
                {items.map((item, index) => (
                  <li key={`${item.start}-${index}`}>
                    <span className="mr-1 text-[var(--workspace-subtle)]">{index + 1}.</span>
                    {item.service_name}
                    <span className="mt-0.5 block text-xs font-normal text-[var(--workspace-muted)]">
                      {timeFormatter.format(new Date(item.start))}–{timeFormatter.format(new Date(item.end))}
                    </span>
                  </li>
                ))}
              </ol>
            </dd>
          ) : (
            <dd className="text-right font-medium">{booking.service_name}</dd>
          )}
        </div>
        {booking.staff_name && (
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--workspace-muted)]">{t('booking.master')}</dt>
            <dd className="text-right font-medium">{booking.staff_name}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.dateTime')}</dt>
          <dd className="text-right font-medium">
            {dateTime}
            <span className="mt-1 block text-xs font-normal text-[var(--workspace-muted)]">{booking.timezone}</span>
          </dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.price')}</dt>
          <dd className="text-right font-medium">
            {booking.price === null || booking.price === undefined
              ? t('booking.priceOnRequest')
              : formatCurrency(booking.price, booking.currency as Currency)}
          </dd>
        </div>
      </dl>

      {payment && (
        <DepositStep payment={payment} timezone={booking.timezone} currency={booking.currency} />
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {booking.manage_token && (
          <a
            href={`/manage#token=${encodeURIComponent(booking.manage_token)}`}
            {...outsideLink(embedded)}
            className="ui-button ui-button-primary"
          >
            {t('booking.manageLink')}
          </a>
        )}
        <button
          type="button"
          onClick={onNew}
          className="ui-button ui-button-secondary"
        >
          {t('booking.newBooking')}
        </button>
      </div>
      {booking.manage_token && (
        <p className="mt-3 text-xs text-[var(--workspace-muted)]">{t('booking.manageHint')}</p>
      )}
      {booking.manage_token && <SaveToCabinet manageToken={booking.manage_token} />}
    </section>
  )
}

export default function BookingPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const [searchParams] = useSearchParams()
  const { t } = useTranslation()
  const labels = useLabels()

  const [step, setStep] = useState<BookingStep>('service')
  const [selectedServices, setSelectedServices] = useState<PublicServiceOut[]>([])
  const [selectedStaffId, setSelectedStaffId] = useState<number | null>(null)
  // a chain: a master per service, null = any master who does it
  const [chainStaff, setChainStaff] = useState<(number | null)[]>([])
  const [chainParallel, setChainParallel] = useState<boolean[]>([])
  const [selectedSlot, setSelectedSlot] = useState<PublicSlotOut | null>(null)
  // XT-1164: "choose another time" goes back to the day of the time that was just taken
  const [preferredDay, setPreferredDay] = useState<string | null>(null)
  const [details, setDetails] = useState<ContactDetails>(EMPTY_DETAILS)
  const [answers, setAnswers] = useState<Record<string, unknown>>({})
  const [requestId, setRequestId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<unknown>(null)
  const [result, setResult] = useState<PublicBookingOut | null>(null)
  const submitLock = useRef(false)
  const utm = linkUtm(searchParams)
  // R20: each step once per page load, nothing kept in the browser
  const reportedSteps = useRef(new Set<FunnelStep>())
  const reportStep = (funnelStep: FunnelStep) => {
    if (!slug || reportedSteps.current.has(funnelStep)) return
    reportedSteps.current.add(funnelStep)
    reportFunnelStep(slug, funnelStep, utm.utm_source)
  }

  const businessQuery = useQuery<PublicBusinessOut>({
    queryKey: ['public-booking', slug, 'business'],
    queryFn: async () => {
      const { data } = await api.get(`/public/booking/${encodeURIComponent(slug)}`)
      return data
    },
    enabled: Boolean(slug),
    retry: false,
  })

  const business = businessQuery.data
  useEffect(() => {
    if (business) reportStep('opened')
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the salon page is there
  }, [business])
  // ?service=7 from a service link, ?service=5,6 from "Book again" in the visitor cabinet (W89)
  const presetServiceKey = searchParams.get('service') ?? ''
  const presetApplied = useRef(false)
  const servicesQuery = useQuery<PublicServiceOut[]>({
    queryKey: ['public-booking', slug, 'services'],
    queryFn: async () => {
      const { data } = await api.get(`/public/booking/${encodeURIComponent(slug)}/services`)
      return data
    },
    enabled: Boolean(business),
    retry: false,
  })

  useEffect(() => {
    if (presetApplied.current || !servicesQuery.data) return
    const ids = [...new Set(presetServiceKey.split(',').map(Number).filter((id) => Number.isInteger(id) && id > 0))]
    // services the salon no longer offers online are skipped, the rest keep the link's order
    const matches = ids.flatMap((id) => servicesQuery.data?.filter((service) => service.id === id) ?? [])
    if (!matches.length) return
    presetApplied.current = true
    setSelectedServices(matches)
    reportStep('service')
    setStep('staff')
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reportStep only adds to a ref
  }, [presetServiceKey, servicesQuery.data])

  const selectedServiceIds = selectedServices.map((service) => service.id)
  const isChain = selectedServices.length > 1
  const anyMaster = selectedStaffId === null && !isChain
  const anyParallel = isChain && chainParallel.some((flag, index) => index > 0 && flag)

  const staffQuery = useQuery<PublicStaffOut[][]>({
    queryKey: ['public-booking', slug, 'staff', selectedServiceIds.join(',')],
    queryFn: async () => {
      if (selectedServiceIds.length === 0) return []
      const responses = await Promise.all(
        selectedServiceIds.map(async (serviceId) => {
          const { data } = await api.get<PublicStaffOut[]>(
            `/public/booking/${encodeURIComponent(slug)}/staff`,
            { params: { service_id: serviceId } },
          )
          return data
        }),
      )
      return responses
    },
    enabled: selectedServiceIds.length > 0,
    retry: false,
  })

  const dateFrom = business ? salonDate(business.timezone, 0) : null
  const dateTo = business ? salonDate(business.timezone, 13) : null

  const slotsQuery = useQuery<PublicSlotsOut>({
    queryKey: [
      'public-booking',
      slug,
      'slots',
      selectedServiceIds.join(','),
      selectedStaffId,
      chainStaff.join(','),
      chainParallel.join(','),
      dateFrom,
      dateTo,
    ],
    queryFn: async () => {
      if (selectedServiceIds.length === 0 || !dateFrom || !dateTo) throw new Error('Missing booking range')
      if (!isChain) {
        const { data } = await api.get(`/public/booking/${encodeURIComponent(slug)}/slots`, {
          params: {
            service_id: selectedServiceIds[0],
            staff_id: selectedStaffId ?? undefined,
            date_from: dateFrom,
            date_to: dateTo,
          },
        })
        return data
      }
      const params = new URLSearchParams({ date_from: dateFrom, date_to: dateTo })
      selectedServiceIds.forEach((serviceId) => params.append('service_ids', String(serviceId)))
      selectedServiceIds.forEach((_serviceId, index) => params.append('staff_ids', String(chainStaff[index] ?? 0)))
      if (anyParallel) {
        selectedServiceIds.forEach((_serviceId, index) => params.append('parallel', String(index > 0 && Boolean(chainParallel[index]))))
      }
      const { data } = await api.get(
        `/public/booking/${encodeURIComponent(slug)}/chain-slots?${params.toString()}`,
      )
      return data
    },
    enabled: step === 'time' && selectedServiceIds.length > 0 && Boolean(dateFrom) && Boolean(dateTo),
    retry: false,
  })

  const handleToggleService = (service: PublicServiceOut) => {
    setSelectedServices((current) =>
      current.some((item) => item.id === service.id)
        ? current.filter((item) => item.id !== service.id)
        : [...current, service],
    )
    setSelectedStaffId(null)
    setChainStaff([])
    setChainParallel([])
    setSelectedSlot(null)
    setRequestId(null)
    setSubmitError(null)
  }

  const handleServicesContinue = () => {
    if (selectedServices.length === 0) return
    reportStep('service')
    setStep('staff')
  }

  const handleSelectStaff = (staffId: number | null) => {
    setSelectedStaffId(staffId)
    setSelectedSlot(null)
    setRequestId(null)
    setSubmitError(null)
    setStep('time')
  }

  const handleChainStaffContinue = () => {
    setSelectedSlot(null)
    setRequestId(null)
    setSubmitError(null)
    setStep('time')
  }

  const handleSelectSlot = (slot: PublicSlotOut) => {
    if (selectedSlot && (
      selectedSlot.start !== slot.start
      || selectedSlot.staff_id !== slot.staff_id
      || (selectedSlot.staff_ids ?? []).join(',') !== (slot.staff_ids ?? []).join(',')
    )) {
      setRequestId(null)
    }
    setSelectedSlot(slot)
    setSubmitError(null)
    reportStep('time')
    setStep('contact')
  }

  const handleContactSubmit = () => {
    if (!requestId) setRequestId(newRequestId())
    setSubmitError(null)
    setStep('summary')
  }

  const handleChooseAnotherTime = () => {
    const taken = selectedSlot?.start
    setPreferredDay(slotsQuery.data?.days.find((day) => day.slots.some((slot) => slot.start === taken))?.date ?? null)
    void slotsQuery.refetch()
    setSelectedSlot(null)
    setRequestId(null)
    setSubmitError(null)
    setStep('time')
  }

  const handleConfirm = async () => {
    if (selectedServices.length === 0 || !selectedSlot || submitLock.current) return
    submitLock.current = true
    const id = requestId ?? newRequestId()
    if (!requestId) setRequestId(id)

    const phone = details.phone.trim()
    const email = details.email.trim().toLowerCase()
    const payload: PublicBookingCreate = {
      // "any master": the server picks whoever is free when the booking lands, the slot's
      // master is only who it would be right now - for one service and for each chain item
      ...(isChain
        ? {
            service_ids: selectedServiceIds,
            staff_ids: selectedServiceIds.map((_id, index) => chainStaff[index] ?? null),
            ...(anyParallel ? { parallel: selectedServiceIds.map((_id, index) => index > 0 && Boolean(chainParallel[index])) } : {}),
          }
        : { service_id: selectedServiceIds[0], ...(anyMaster ? {} : { staff_id: selectedSlot.staff_id }) }),
      start: selectedSlot.start,
      full_name: details.fullName.trim(),
      phone: phone || undefined,
      email: email || undefined,
      marketing_consent: details.marketingConsent,
      processing_consent: details.processingConsent,
      client_request_id: id,
      ...utm,
      ...(Object.keys(answers).length > 0 ? { fields: answers } : {}),
    }

    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const { data } = await api.post<PublicBookingOut>(
        `/public/booking/${encodeURIComponent(slug)}/bookings`,
        payload,
      )
      setResult(data)
      setStep('done')
      trackBooking()
    } catch (error) {
      setSubmitError(error)
    } finally {
      submitLock.current = false
      setIsSubmitting(false)
    }
  }

  const startNewBooking = () => {
    setStep('service')
    setSelectedServices([])
    setSelectedStaffId(null)
    setChainStaff([])
    setChainParallel([])
    setSelectedSlot(null)
    setDetails(EMPTY_DETAILS)
    setAnswers({})
    setRequestId(null)
    setIsSubmitting(false)
    setSubmitError(null)
    setResult(null)
  }

  if (businessQuery.isLoading) {
    return (
      <PublicFrame>
        <div className="flex justify-center py-24">
          <LoadingSpinner size="lg" />
        </div>
      </PublicFrame>
    )
  }

  if (businessQuery.isError) {
    if (apiErrorStatus(businessQuery.error) === 404) return <Unavailable />
    if (isSalonPaused(businessQuery.error)) return <PublicFrame><SalonPaused salon={pausedSalon(businessQuery.error)} /></PublicFrame>
    return <LoadError retry={businessQuery.refetch} />
  }

  if (!business) return <Unavailable />

  const currency = business.currency as Currency
  const services = servicesQuery.data ?? []
  const selectedService = selectedServices[0] ?? null
  const selectedTotalMinutes = chainMinutes(selectedServices.map((service, index) => ({
    duration: service.duration_minutes,
    parallel: isChain && Boolean(chainParallel[index]),
  })))
  const selectedPriceKnown = selectedServices.every(
    (service) => service.price !== null && service.price !== undefined,
  )
  const selectedTotalPrice = selectedServices.reduce((sum, service) => sum + (service.price ?? 0), 0)
  const staffLists = staffQuery.data ?? []
  const nameOf = (staffId: number | null | undefined) =>
    staffId ? staffLists.flat().find((person) => person.id === staffId)?.full_name ?? null : null
  const staffIdForSummary = selectedSlot?.staff_id ?? selectedStaffId
  const bookedStaffName = nameOf(staffIdForSummary)
  // with "any master" the final name is only known after booking, so don't promise one
  const summaryStaffName = isChain
    ? selectedServices.map((_service, index) => nameOf(chainStaff[index]) ?? t('booking.anyMaster')).join(' + ')
    : anyMaster && selectedSlot ? t('booking.anyMaster') : bookedStaffName

  return (
    <PublicFrame>
      <SalonTrackingConsent slug={slug} analytics={business.analytics} />
      <section className="ui-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-[28px] font-semibold leading-tight tracking-[-.03em]">{business.name}</h1>
            {business.business_type && (
              <p className="mt-1 text-sm text-[var(--workspace-muted)]">{labels.businessType(business.business_type)}</p>
            )}
          </div>
          <StatusBadge tone="success" className="px-3 py-1">
            {t('booking.noAccount')}
          </StatusBadge>
        </div>

        {business.description && (
          <p className="mt-4 whitespace-pre-line text-sm text-[var(--workspace-muted)]">{business.description}</p>
        )}

        {/* a salon that left no contacts shouldn't show an empty Contacts heading */}
        {(business.address || business.phone || business.email) && (
        <div className="mt-6 border-t border-[var(--workspace-line)] pt-4">
          <h2 className="text-sm font-semibold text-[var(--workspace-muted)]">{t('booking.contacts')}</h2>
          <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
            {business.address && (
              <div>
                <dt className="text-[var(--workspace-muted)]">{t('business.address')}</dt>
                <dd>{business.address}</dd>
              </div>
            )}
            {business.phone && (
              <div>
                <dt className="text-[var(--workspace-muted)]">{t('clients.phone')}</dt>
                <dd>
                  <a className="text-[var(--workspace-accent)] hover:underline" href={`tel:${business.phone}`}>
                    {business.phone}
                  </a>
                </dd>
              </div>
            )}
            {business.email && (
              <div>
                <dt className="text-[var(--workspace-muted)]">{t('clients.email')}</dt>
                <dd>
                  <a className="text-[var(--workspace-accent)] hover:underline" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
        )}
      </section>

      {step === 'done' && result ? (
        <BookingSuccess booking={result} onNew={startNewBooking} />
      ) : (
        <section className="mt-6 ui-card p-6 sm:p-8">
          {selectedServices.length > 0 && step !== 'service' && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[var(--workspace-fill)] px-4 py-3 text-sm">
              <span className="font-medium">{selectedServices.map((service) => service.name).join(' + ')}</span>
              <span className="text-[var(--workspace-muted)]">
                {selectedTotalMinutes} {t('services.min')} ·{' '}
                {selectedPriceKnown
                  ? formatCurrency(selectedTotalPrice, currency)
                  : t('booking.priceOnRequest')}
              </span>
            </div>
          )}

          {step === 'service' ? (
            servicesQuery.isLoading ? (
              <div className="flex justify-center py-10">
                <LoadingSpinner />
              </div>
            ) : servicesQuery.isError ? (
              <div role="alert" className="rounded-2xl border border-transparent bg-[var(--tint-red)] p-4 text-sm text-[var(--tint-red-ink)]">
                <p>{t('common.loadError')}</p>
                <button
                  type="button"
                  onClick={() => void servicesQuery.refetch()}
                  className="mt-2 ui-button ui-button-danger"
                >
                  {t('common.retry')}
                </button>
              </div>
            ) : services.length === 0 ? (
              <>
                <h2 className="text-lg font-semibold">{t('booking.servicesTitle')}</h2>
                <p className="mt-3 text-sm text-[var(--workspace-muted)]">{t('booking.noServices')}</p>
              </>
            ) : (
              <ServiceStep
                services={services}
                currency={currency}
                selectedIds={selectedServiceIds}
                onToggle={handleToggleService}
                onContinue={handleServicesContinue}
              />
            )
          ) : step === 'staff' && isChain ? (
            <ChainStaffStep
              services={selectedServices}
              staff={staffLists}
              value={chainStaff}
              parallel={chainParallel}
              onParallelChange={setChainParallel}
              isLoading={staffQuery.isLoading}
              isError={staffQuery.isError}
              onRetry={staffQuery.refetch}
              onChange={setChainStaff}
              onContinue={handleChainStaffContinue}
              onBack={() => setStep('service')}
            />
          ) : step === 'staff' ? (
            <StaffStep
              staff={staffLists[0] ?? []}
              isLoading={staffQuery.isLoading}
              isError={staffQuery.isError}
              onRetry={staffQuery.refetch}
              onSelect={handleSelectStaff}
              onBack={() => setStep('service')}
            />
          ) : step === 'time' ? (
            <TimeStep
              days={slotsQuery.data?.days ?? []}
              timezone={slotsQuery.data?.timezone ?? business.timezone}
              selectedStart={selectedSlot?.start ?? null}
              preferredDay={preferredDay}
              isLoading={slotsQuery.isLoading}
              isError={slotsQuery.isError}
              onRetry={slotsQuery.refetch}
              onSelect={handleSelectSlot}
              onWaitlist={isChain ? undefined : () => setStep('waitlist')}
              onBack={() => setStep('staff')}
            />
          ) : step === 'waitlist' ? (
            selectedService && !isChain ? (
              <WaitlistForm
                slug={slug}
                service={selectedService}
                staffId={selectedStaffId}
                staffName={bookedStaffName}
                timezone={slotsQuery.data?.timezone ?? business.timezone}
                onBack={() => setStep('time')}
              />
            ) : null
          ) : step === 'contact' ? (
            selectedServices.length > 0 && selectedSlot ? (
              <ContactStep
                value={details}
                onChange={setDetails}
                fields={business.fields}
                answers={answers}
                onAnswersChange={setAnswers}
                onSubmit={handleContactSubmit}
                onBack={() => setStep('time')}
              />
            ) : null
          ) : step === 'summary' ? (
            selectedServices.length > 0 && selectedSlot ? (
              <BookingSummary
                services={selectedServices}
                totalMinutes={selectedTotalMinutes}
                staffName={summaryStaffName}
                slot={selectedSlot}
                timezone={slotsQuery.data?.timezone ?? business.timezone}
                details={details}
                currency={currency}
                depositType={business.deposit_type ?? 'none'}
                depositValue={business.deposit_value ?? 0}
                depositHoldMinutes={business.deposit_hold_minutes ?? 30}
                cancelWindowHours={business.cancel_window_hours ?? 24}
                isSubmitting={isSubmitting}
                error={submitError}
                onConfirm={() => void handleConfirm()}
                onChooseAnotherTime={handleChooseAnotherTime}
                onBack={() => setStep('contact')}
              />
            ) : null
          ) : null}
        </section>
      )}
    </PublicFrame>
  )
}
