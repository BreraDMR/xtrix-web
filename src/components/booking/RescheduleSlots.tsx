import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import type { PublicSlotsOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import LoadingSpinner from '../LoadingSpinner'
import { INTL_LOCALE } from './intl'

const dayKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

// XT-1199: the free times of the guest's own visit for the next two weeks; picking one fills the form below
export default function RescheduleSlots({ queryKey, load, selected, onPick }: {
  queryKey: readonly unknown[]
  load: (dateFrom: string, dateTo: string, signal: AbortSignal) => Promise<PublicSlotsOut>
  selected: string | null
  onPick: (start: string) => void
}) {
  const { t, locale } = useTranslation()
  const today = new Date()
  const dateFrom = dayKey(today)
  const dateTo = dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 13))
  const slots = useQuery({
    queryKey: [...queryKey, 'reschedule-slots', dateFrom, dateTo],
    queryFn: ({ signal }) => load(dateFrom, dateTo, signal),
    retry: false,
  })
  const days = (slots.data?.days ?? []).filter((day) => day.slots.length > 0)
  const [day, setDay] = useState<string | null>(null)
  useEffect(() => {
    setDay((current) => (days.some((item) => item.date === current) ? current : days[0]?.date ?? null))
  }, [slots.data]) // eslint-disable-line react-hooks/exhaustive-deps

  const intl = INTL_LOCALE[locale]
  const dayLabel = new Intl.DateTimeFormat(intl, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
  const timeLabel = new Intl.DateTimeFormat(intl, { hour: '2-digit', minute: '2-digit', timeZone: slots.data?.timezone || 'UTC' })
  const same = (a: string, b: string | null) => !!b && new Date(a).getTime() === new Date(b).getTime()

  if (slots.isPending) return <div className="py-2"><LoadingSpinner size="sm" /></div>
  if (slots.isError) return <p className="text-xs text-[var(--workspace-muted)]">{t('reschedule.slotsFailed')}</p>
  if (!days.length) return <p className="text-xs text-[var(--workspace-muted)]">{t('reschedule.noSlots')}</p>
  const active = days.find((item) => item.date === day) ?? days[0]
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-[var(--workspace-muted)]">{t('reschedule.freeTimes')}</p>
      <div className="flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label={t('reschedule.freeDays')}>
        {days.map((item) => (
          <button key={item.date} type="button" aria-pressed={item.date === active.date} onClick={() => setDay(item.date)}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs capitalize ${item.date === active.date
              ? 'border-[var(--workspace-accent)] bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent)]'
              : 'border-[var(--workspace-line)] text-[var(--workspace-ink)]'}`}>
            {dayLabel.format(new Date(`${item.date}T00:00:00Z`))}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('reschedule.freeTimes')}>
        {active.slots.map((slot) => (
          <button key={slot.start} type="button" aria-pressed={same(slot.start, selected)} onClick={() => onPick(slot.start)}
            className={`rounded-lg border px-2.5 py-1 text-sm tabular-nums ${same(slot.start, selected)
              ? 'border-[var(--workspace-accent-fill)] bg-[var(--workspace-accent-fill)] text-white'
              : 'border-[var(--workspace-line)] text-[var(--workspace-ink)] hover:bg-[var(--workspace-hover)]'}`}>
            {timeLabel.format(new Date(slot.start))}
          </button>
        ))}
      </div>
    </div>
  )
}
