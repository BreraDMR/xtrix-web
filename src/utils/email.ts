// Mirrors the API's email check (python email-validator): a plain shape test plus the
// special-use domains it refuses (RFC 6761 and friends), e.g. name@salon.test or name@pc.local.
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const RESERVED_DOMAINS = ['arpa', 'invalid', 'local', 'localhost', 'onion', 'test']

export function isReservedEmailDomain(email: string): boolean {
  const domain = email.trim().toLowerCase().split('@').pop()?.replace(/\.$/, '') ?? ''
  return RESERVED_DOMAINS.some((name) => domain === name || domain.endsWith(`.${name}`))
}

export function isEmailValid(email: string): boolean {
  const value = email.trim()
  return EMAIL_SHAPE.test(value) && !isReservedEmailDomain(value)
}
