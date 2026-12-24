import { Link } from 'react-router-dom'
import { LuCircleAlert, LuCircleCheck } from 'react-icons/lu'

import type { PublicBookingSettingsOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { Locale } from '../../store/localeStore'
import { INTL_LOCALE } from '../booking/intl'

// A plain salon day from the api ("2030-03-05"), shown as that day whatever the browser's zone.
function freeDay(day: string, locale: Locale): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString(INTL_LOCALE[locale], {
    weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC',
  })
}

// The link's checklist: a bookable service, working hours and (W78) a free time a guest would
// actually see in the next two weeks. An older api without first_free_day keeps the first two.
export default function BookingReadiness({ settings }: { settings: PublicBookingSettingsOut }) {
  const { t, locale } = useTranslation()
  const ready = Boolean(settings.has_bookable_service && settings.has_schedule && settings.first_free_day !== null)

  return (
    <>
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
      {settings.has_bookable_service && settings.has_schedule && settings.first_free_day !== undefined && (
        <li className="flex items-start gap-2">
          {settings.first_free_day ? (
            <LuCircleCheck className="h-5 w-5 shrink-0 text-[var(--tint-green-ink)]" aria-hidden="true" />
          ) : (
            <LuCircleAlert className="h-5 w-5 shrink-0 text-[var(--tint-amber-ink)]" aria-hidden="true" />
          )}
          <span className="min-w-0">
            {settings.first_free_day ? (
              <span>{t('business.publicBooking.freeFrom')} {freeDay(settings.first_free_day, locale)}</span>
            ) : (
              <>
                <span className="text-[var(--tint-amber-ink)]">{t('business.publicBooking.noFreeTime')}</span>{' '}
                <Link to="/app/schedules" className="text-[var(--workspace-accent)] hover:underline">
                  {t('business.publicBooking.checkSchedule')}
                </Link>
              </>
            )}
          </span>
        </li>
      )}
      {/* doesn't make the link unready, but a guest who hears nothing after booking calls or never comes */}
      {settings.guest_emails_on === false && (
        <li className="flex items-start gap-2">
          <LuCircleAlert className="h-5 w-5 shrink-0 text-[var(--tint-amber-ink)]" aria-hidden="true" />
          <span className="min-w-0">
            <span className="text-[var(--tint-amber-ink)]">{t('business.publicBooking.emailsOff')}</span>{' '}
            <Link to="/app/notifications" className="text-[var(--workspace-accent)] hover:underline">
              {t('business.publicBooking.emailsOffLink')}
            </Link>
          </span>
        </li>
      )}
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
    )}    </>
  )
}
