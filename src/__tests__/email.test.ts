import { describe, expect, it } from 'vitest'
import { isEmailValid, isReservedEmailDomain } from '../utils/email'
import { validateEmail } from '../utils/validation'

describe('email check', () => {
  it.each(['nora@salon.test', 'a@localhost', 'a@pc.local', 'a@x.invalid', 'a@abc.onion', 'a@1.in-addr.arpa', 'A@SALON.TEST', 'a@salon.test.'])(
    'refuses the reserved domain in %s like the API does', (email) => {
      expect(isReservedEmailDomain(email)).toBe(true)
      expect(isEmailValid(email)).toBe(false)
      expect(validateEmail(email)).not.toBeNull()
    })

  it.each(['nora@example.com', 'a@testing.cz', 'a@local-salon.com', 'a@contest.io', ' nora@gmail.com '])('accepts %s', (email) => {
    expect(isEmailValid(email)).toBe(true)
    expect(validateEmail(email)).toBeNull()
  })

  it('still refuses a malformed address', () => {
    expect(isEmailValid('nora@')).toBe(false)
    expect(isEmailValid('nora example.com')).toBe(false)
  })
})
