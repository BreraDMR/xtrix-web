import { expect, it } from 'vitest'
import translations from '../i18n/translations'

// both lists stand side by side on the clients page: the same words there read as one list shown twice
it('names the empty choice of the attendance and segment filters differently', () => {
  const attendance = translations['clients.attendanceAll']
  const segments = translations['clientSegments.all']
  for (const locale of ['en', 'ru', 'cs', 'pl', 'de'] as const) expect(attendance[locale]).not.toBe(segments[locale])
})
