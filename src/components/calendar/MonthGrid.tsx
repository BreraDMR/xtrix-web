import { format, parseISO } from 'date-fns'
import { cs, de, enUS, pl, ru } from 'date-fns/locale'
import { useLocaleStore } from '../../store/localeStore'
import { formatVisits } from '../../utils/plural'
import { MONTH_GRID_DAYS, monthGridStart } from './monthRange'
import { addCalendarDays } from './timeline'

const DATE_LOCALES = { en: enUS, ru, cs, pl, de }

// The month of the CRM calendar (W4): visits per day from /visits/day-counts, a day opens the day view.
export default function MonthGrid({ monthKey, counts, today, onPickDay }: {
  monthKey: string
  counts: ReadonlyMap<string, number>
  today: string
  onPickDay: (dayKey: string) => void
}) {
  const locale = useLocaleStore((state) => state.locale)
  const dateLocale = DATE_LOCALES[locale] ?? enUS
  const start = monthGridStart(monthKey)
  const days = Array.from({ length: MONTH_GRID_DAYS }, (_, index) => addCalendarDays(start, index))
  const title = format(parseISO(`${monthKey}-01`), 'LLLL yyyy', { locale: dateLocale })

  return (
    <section aria-label={title}>
      <h3 className="mb-2 text-sm font-semibold capitalize text-[var(--workspace-ink)]">{title}</h3>
      <div className="grid grid-cols-7 gap-1" role="presentation">
        {days.slice(0, 7).map((key) => (
          <div key={key} aria-hidden="true" className="pb-1 text-center text-[11px] font-medium uppercase text-[var(--workspace-subtle)]">
            {format(parseISO(key), 'EEEEEE', { locale: dateLocale })}
          </div>
        ))}
        {days.map((key) => {
          const count = counts.get(key) ?? 0
          const inMonth = key.startsWith(monthKey)
          const label = `${format(parseISO(key), 'd MMMM yyyy', { locale: dateLocale })}: ${formatVisits(count, locale)}`
          return (
            <button
              key={key}
              type="button"
              aria-label={label}
              aria-current={key === today ? 'date' : undefined}
              onClick={() => onPickDay(key)}
              className={`flex min-h-16 flex-col items-start justify-between rounded-lg border p-1.5 text-left transition-colors hover:bg-[var(--workspace-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--workspace-accent)] ${
                inMonth ? 'border-[var(--workspace-line)]' : 'border-transparent opacity-50'
              } ${key === today ? 'ring-1 ring-[var(--workspace-accent)]' : ''}`}
            >
              <span className="text-xs tabular-nums text-[var(--workspace-muted)]">{Number(key.slice(8))}</span>
              {count > 0 && (
                <span aria-hidden="true" className="rounded-full bg-[var(--workspace-accent-soft)] px-2 py-0.5 text-xs font-semibold tabular-nums text-[var(--workspace-accent-ink)]">
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
