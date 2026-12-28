import { describe, expect, it } from 'vitest'
import translations from '../i18n/translations'

// XT-1222: registration is open to everyone, so what people see after sign-up no longer talks
// about a pilot (the invitation text stays, but is shown only while registration needs one)
const shown = ['pilot.paymentUnavailable', 'pilot.unavailable', 'pilot.signupClosed', 'pilot.unavailableTitle'] as const

describe('texts after open registration', () => {
  it.each(shown)('%s does not mention a pilot in any language', key => {
    for (const [lang, text] of Object.entries(translations[key])) {
      expect(text, `${key}.${lang}`).not.toMatch(/pilot|пилот/i)
    }
  })
})
