import { useTranslation } from '../../hooks/useTranslation'
import { apiErrorCode, apiErrorStatus, apiErrorMessage } from '../../api/errors'
import { formatCurrency, type Currency } from '../../utils/currency'
import { INTL_LOCALE } from './intl'
import type { ContactDetails } from './types'
import type { PublicServiceOut, PublicSlotOut } from '../../api/types'

type BookingSummaryProps = {
  services: PublicServiceOut[]
  // services that run at the same time don't add up; the page knows how the chain is laid out
  totalMinutes?: number
  staffName: string | null
  slot: PublicSlotOut
  timezone: string
  details: ContactDetails
  currency: Currency
  depositType: 'none' | 'fixed' | 'percentage'
  depositValue: number
  depositHoldMinutes: number
  // XT-1165: the salon's online cancel / move window, hours before the visit (0 = until it starts)
  cancelWindowHours?: number
  isSubmitting: boolean
  error: unknown | null
  onConfirm: () => void
  onChooseAnotherTime: () => void
  onBack: () => void
}

export default function BookingSummary({
  services,
  totalMinutes: chainTotal,
  staffName,
  slot,
  timezone,
  details,
  currency,
  depositType,
  depositValue,
  depositHoldMinutes,
  cancelWindowHours = 24,
  isSubmitting,
  error,
  onConfirm,
  onChooseAnotherTime,
  onBack,
}: BookingSummaryProps) {
  const { t, locale } = useTranslation()
  const dateTime = new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: timezone,
  }).format(new Date(slot.start))
  // only a taken time sends the guest back to the slots; "still saving" and a reused key say so in the text
  // (an api from before W74 sends no code: every 409 was a taken time there)
  const code = error ? apiErrorCode(error) : undefined
  const conflict = error ? apiErrorStatus(error) === 409 && (code === undefined || code === 'slot_unavailable') : false
  const message = error ? apiErrorMessage(error, t('common.loadError')) : null
  const totalMinutes = chainTotal ?? services.reduce((sum, service) => sum + service.duration_minutes, 0)
  const priceKnown = services.every((service) => service.price !== null && service.price !== undefined)
  const totalPrice = services.reduce((sum, service) => sum + (service.price ?? 0), 0)
  const deposit = !priceKnown || depositType === 'none'
    ? 0
    : depositType === 'fixed'
      ? Math.min(depositValue, totalPrice)
      : Math.round(totalPrice * depositValue) / 100
  const remaining = Math.round((totalPrice - deposit) * 100) / 100

  return (
    <div>
      <h2 className="text-lg font-semibold">{t('booking.summary')}</h2>

      <dl className="mt-4 divide-y divide-[var(--workspace-line)] text-sm">
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.service')}</dt>
          {services.length > 1 ? (
            <dd className="text-right font-medium">
              <ol className="space-y-1">
                {services.map((service, index) => (
                  <li key={service.id}>
                    <span className="mr-1 text-[var(--workspace-subtle)]">{index + 1}.</span>
                    {service.name}
                  </li>
                ))}
              </ol>
            </dd>
          ) : (
            <dd className="text-right font-medium">{services[0]?.name}</dd>
          )}
        </div>
        {services.length > 1 && (
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--workspace-muted)]">{t('booking.chainDuration')}</dt>
            <dd className="text-right font-medium">
              {totalMinutes} {t('services.min')}
            </dd>
          </div>
        )}
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.price')}</dt>
          <dd className="text-right font-medium">
            {priceKnown ? formatCurrency(totalPrice, currency) : t('booking.priceOnRequest')}
          </dd>
        </div>
        {deposit > 0 && (
          <div className="py-3">
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--workspace-muted)]">{t('booking.depositTermsTitle')}</dt>
              <dd className="text-right font-medium">{formatCurrency(deposit, currency)}</dd>
            </div>
            <p className="mt-1 text-right text-xs text-[var(--workspace-muted)]">
              {depositType === 'percentage'
                ? t('booking.depositPercent').replace('{n}', String(depositValue))
                : t('booking.depositFixed')}
              {' · '}
              {t('booking.remainingAmount')}: {formatCurrency(remaining, currency)}
            </p>
            <p className="mt-1 text-right text-xs text-[var(--workspace-muted)]">
              {t('booking.holdMinutes').replace('{n}', String(depositHoldMinutes))}
            </p>
          </div>
        )}
        {staffName && (
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--workspace-muted)]">{t('booking.master')}</dt>
            <dd className="text-right font-medium">{staffName}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.dateTime')}</dt>
          <dd className="text-right font-medium">
            {dateTime}
            <span className="mt-1 block text-xs font-normal text-[var(--workspace-muted)]">{timezone}</span>
          </dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[var(--workspace-muted)]">{t('booking.contact')}</dt>
          <dd className="text-right font-medium">
            {details.fullName}
            <span className="mt-1 block text-xs font-normal text-[var(--workspace-muted)]">
              {details.phone || details.email}
            </span>
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-[var(--workspace-muted)]">
        {cancelWindowHours > 0
          ? t('booking.cancelWindowNote').replace('{hours}', String(cancelWindowHours))
          : t('booking.cancelUntilStartNote')}
      </p>

      {message && (
        <div role="alert" className="mt-4 rounded-2xl border border-transparent bg-[var(--tint-amber)] p-4 text-sm text-[var(--tint-amber-ink)]">
          <p>{message}</p>
          {conflict && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onChooseAnotherTime}
              className="mt-2 rounded-xl border border-[var(--tint-amber-ink)]/30 px-3 py-1.5 font-medium hover:brightness-[.98] disabled:opacity-60"
            >
              {t('booking.chooseAnotherTime')}
            </button>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="ui-button ui-button-secondary"
        >
          {t('booking.back')}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="ui-button ui-button-primary"
        >
          {isSubmitting ? t('booking.submitting') : t('booking.confirm')}
        </button>
      </div>
    </div>
  )
}
