import { expect, it } from 'vitest'
import { isoToZonedWallTime, zonedWallTimeToIso } from '../utils/dates'

// The night the clocks go back 02:30 happens twice. Typed by hand it means the first one, the way Date reads it.
it('reads a repeated wall time as its first occurrence', () => {
  expect(zonedWallTimeToIso('2026-10-25', '02:30', 'Europe/Prague')).toBe('2026-10-25T00:30:00.000Z')
  expect(zonedWallTimeToIso('2026-11-01', '01:30', 'America/New_York')).toBe('2026-11-01T05:30:00.000Z')
})

it('keeps the hours around both clock changes', () => {
  for (const [day, time, iso] of [
    ['2026-10-25', '01:30', '2026-10-24T23:30:00.000Z'], ['2026-10-25', '03:30', '2026-10-25T02:30:00.000Z'],
    ['2026-03-29', '01:30', '2026-03-29T00:30:00.000Z'], ['2026-03-29', '03:30', '2026-03-29T01:30:00.000Z'],
    ['2026-07-01', '10:00', '2026-07-01T08:00:00.000Z'], ['2026-10-26', '00:15', '2026-10-25T23:15:00.000Z'],
  ]) {
    expect(zonedWallTimeToIso(day, time, 'Europe/Prague')).toBe(iso)
    expect(isoToZonedWallTime(iso, 'Europe/Prague')).toEqual({ day, time })
  }
})
