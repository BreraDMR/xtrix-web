import type { ClientLanguage } from '../api/types'

// Same rule as the API (app/api/core/client_language.py, W68): a foreign phone number picks a new
// client's language. Only foreign ones - a +420 client of a Prague salon keeps the salon's language.
// Left out on purpose: +380 (no Ukrainian; Russian is not a safe guess), +41, +32.
const PHONE_LANGUAGES: Record<string, ClientLanguage> = {
  '420': 'cs', '421': 'cs',
  '48': 'pl',
  '49': 'de', '43': 'de', '423': 'de',
  '7': 'ru', '375': 'ru',
  '44': 'en', '353': 'en', '1': 'en', '61': 'en', '64': 'en',
}

// salon time zone -> its country calling code, to tell a foreign number from a local one
const TIMEZONE_CALLING_CODES: Record<string, string> = {
  'Europe/Prague': '420', 'Europe/Bratislava': '421', 'Europe/Warsaw': '48',
  'Europe/Berlin': '49', 'Europe/Busingen': '49', 'Europe/Vienna': '43', 'Europe/Vaduz': '423',
  'Europe/Zurich': '41', 'Europe/London': '44', 'Europe/Dublin': '353', 'Europe/Moscow': '7',
  'Europe/Minsk': '375', 'Europe/Kyiv': '380', 'Europe/Kiev': '380', 'Europe/Budapest': '36',
  'Europe/Bucharest': '40', 'Europe/Sofia': '359', 'Europe/Copenhagen': '45',
  'Europe/Stockholm': '46', 'Europe/Oslo': '47', 'Europe/Paris': '33', 'Europe/Madrid': '34',
  'Europe/Rome': '39', 'Europe/Amsterdam': '31', 'Europe/Brussels': '32', 'Europe/Lisbon': '351',
  'Europe/Ljubljana': '386', 'Europe/Zagreb': '385', 'Europe/Vilnius': '370', 'Europe/Riga': '371',
  'Europe/Tallinn': '372', 'Europe/Helsinki': '358', 'Europe/Athens': '30',
}
const KNOWN_CODES = new Set([...Object.keys(PHONE_LANGUAGES), ...Object.values(TIMEZONE_CALLING_CODES)])

export function callingCode(phone: string | null | undefined): string | null {
  const text = (phone ?? '').trim()
  if (!text.startsWith('+')) return null
  const digits = text.replace(/\D/g, '')
  if (digits.length < 8) return null
  for (const size of [3, 2, 1]) {
    if (KNOWN_CODES.has(digits.slice(0, size))) return digits.slice(0, size)
  }
  return null
}

// the language of a foreign number for a salon in this time zone; null = no guess
export function phoneLanguage(phone: string | null | undefined, salonTimezone: string | null | undefined): ClientLanguage | null {
  const home = TIMEZONE_CALLING_CODES[salonTimezone ?? '']
  const code = callingCode(phone)
  if (!home || !code || code === home) return null
  return PHONE_LANGUAGES[code] ?? null
}
