// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// One vercel.json serves staging (API on Render) and production (api.xtrix.cz). Production
// must not allow the staging API, staging must keep it.
type Condition = { type: string; value?: string }
type Rule = { source: string; has?: Condition[]; missing?: Condition[]; headers: { key: string; value: string }[] }
const vercel = JSON.parse(readFileSync(resolve(__dirname, '..', '..', 'vercel.json'), 'utf8')) as { headers: Rule[] }
const PROD_HOSTS = ['xtrix.cz', 'www.xtrix.cz']

function cspFor(host: string, path = '/') {
  const applies = (rule: Rule) =>
    new RegExp(`^${rule.source}$`).test(path)
    && (rule.has ?? []).every(c => c.type !== 'host' || c.value === host)
    && !(rule.missing ?? []).some(c => c.type === 'host' && c.value === host)
  const csps = vercel.headers.filter(applies).flatMap(rule => rule.headers).filter(h => h.key === 'Content-Security-Policy')
  expect(csps, `exactly one CSP for ${host}`).toHaveLength(1)
  return csps[0].value
}

function connectSrc(csp: string) {
  return csp.split(';').map(part => part.trim()).find(part => part.startsWith('connect-src'))?.split(/\s+/).slice(1) ?? []
}

describe('CSP per environment', () => {
  it.each(PROD_HOSTS)('production (%s) talks only to the production API', (host) => {
    const sources = connectSrc(cspFor(host))
    expect(sources).toContain('https://api.xtrix.cz')
    expect(sources.filter(source => /onrender\.com|\.ts\.net/.test(source))).toEqual([])
  })

  it('staging and previews keep the staging API', () => {
    expect(connectSrc(cspFor('xtrix-web-staging.vercel.app'))).toContain('https://xtrix-demo-api.onrender.com')
  })

  it('apart from connect-src both policies are the same', () => {
    const rest = (csp: string) => csp.split(';').map(part => part.trim()).filter(part => !part.startsWith('connect-src'))
    expect(rest(cspFor('xtrix.cz'))).toEqual(rest(cspFor('xtrix-web-staging.vercel.app')))
  })
})

// The booking widget (W5): only /embed/... may sit in another site's iframe, every other page stays closed.
describe('framing per path', () => {
  type Header = { key: string; value: string }
  const matches = (rule: Rule, path: string) => new RegExp(`^${rule.source}$`).test(path)
  const headersFor = (host: string, path: string): Header[] => vercel.headers
    .filter(rule => matches(rule, path)
      && (rule.has ?? []).every(c => c.type !== 'host' || c.value === host)
      && !(rule.missing ?? []).some(c => c.type === 'host' && c.value === host))
    .flatMap(rule => rule.headers)
  const one = (headers: Header[], key: string) => {
    const found = headers.filter(h => h.key === key)
    expect(found.length, key).toBeLessThanOrEqual(1)
    return found[0]?.value
  }
  const frameAncestors = (csp?: string) => csp?.split(';').map(part => part.trim()).find(part => part.startsWith('frame-ancestors'))
  const HOSTS = [...PROD_HOSTS, 'xtrix-web-staging.vercel.app']

  it.each(HOSTS)('keeps the CRM, the booking page and the rest closed to iframes on %s', (host) => {
    for (const path of ['/', '/app/calendar', '/booking/linia', '/manage', '/embedded', '/x/embed/booking/linia']) {
      const headers = headersFor(host, path)
      expect(one(headers, 'X-Frame-Options'), path).toBe('DENY')
      expect(frameAncestors(one(headers, 'Content-Security-Policy')), path).toBe("frame-ancestors 'none'")
    }
  })

  it.each(HOSTS)('lets any https site frame the booking widget on %s, with the same policy otherwise', (host) => {
    const widget = headersFor(host, '/embed/booking/linia')
    expect(one(widget, 'X-Frame-Options')).toBeUndefined()
    const csp = one(widget, 'Content-Security-Policy')!
    expect(frameAncestors(csp)).toBe('frame-ancestors https:')
    const rest = (value: string) => value.split(';').map(part => part.trim()).filter(part => !part.startsWith('frame-ancestors'))
    expect(rest(csp)).toEqual(rest(one(headersFor(host, '/booking/linia'), 'Content-Security-Policy')!))
    expect(one(widget, 'X-Content-Type-Options')).toBe('nosniff')
  })
})

// I5: the salon's own GA4 / Meta Pixel may load on the public booking pages only, never in the CRM
describe('trackers per path', () => {
  type Header = { key: string; value: string }
  const cspAt = (host: string, path: string) => {
    const found: Header[] = vercel.headers
      .filter(rule => new RegExp(`^${rule.source}$`).test(path)
        && (rule.has ?? []).every(c => c.type !== 'host' || c.value === host)
        && !(rule.missing ?? []).some(c => c.type === 'host' && c.value === host))
      .flatMap(rule => rule.headers).filter(h => h.key === 'Content-Security-Policy')
    expect(found, `one CSP for ${host}${path}`).toHaveLength(1)
    return found[0].value
  }
  const HOSTS = [...PROD_HOSTS, 'xtrix-web-staging.vercel.app']

  it.each(HOSTS)('booking and widget pages may load them (%s)', (host) => {
    for (const path of ['/booking/anna', '/embed/booking/anna']) {
      expect(cspAt(host, path)).toContain('https://www.googletagmanager.com')
      expect(cspAt(host, path)).toContain('https://connect.facebook.net')
    }
  })

  it.each(HOSTS)('the CRM and the rest stay closed (%s)', (host) => {
    for (const path of ['/', '/app/clients', '/login', '/questionnaire']) {
      expect(cspAt(host, path)).not.toContain('googletagmanager')
      expect(cspAt(host, path)).not.toContain('facebook')
    }
  })
})
