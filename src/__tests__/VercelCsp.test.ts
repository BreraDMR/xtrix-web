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

function cspFor(host: string) {
  const applies = (rule: Rule) =>
    (rule.has ?? []).every(c => c.type !== 'host' || c.value === host)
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
