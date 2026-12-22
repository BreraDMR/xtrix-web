import { addCalendarDays } from './timeline'

// six weeks from the Monday on or before the 1st cover any month
export const MONTH_GRID_DAYS = 42

export function monthGridStart(monthKey: string): string {
  const first = `${monthKey}-01`
  return addCalendarDays(first, -((new Date(`${first}T12:00:00Z`).getUTCDay() + 6) % 7))
}

export function addCalendarMonths(monthKey: string, count: number): string {
  const [year, month] = monthKey.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1 + count, 1))
  return date.toISOString().slice(0, 7)
}
