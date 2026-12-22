// R19: a random id for this browser, sent with every API call. The server keeps only a keyed
// hash of it, to tell the account owner when someone signs in from a device it hasn't seen.
const KEY = 'xtrix_device_id'

function fresh(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`
}

export function deviceId(): string {
  try {
    const known = localStorage.getItem(KEY)
    if (known) return known
    const made = fresh()
    localStorage.setItem(KEY, made)
    return made
  } catch {
    // storage blocked (private mode): the server falls back to the browser's user agent
    return ''
  }
}
