// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// XT-1007: ready for search engines while still closed. One vercel.json serves production and staging:
// staging (and every host that is not xtrix.cz) is closed always; private pages are never indexed;
// xtrix.cz has one "closed" block, and opening it is one small change (see the card).
type Condition = { type: string; value?: string }
type Rule = { source: string; has?: Condition[]; missing?: Condition[]; headers?: { key: string; value: string }[]; destination?: string }
const root = resolve(__dirname, '..', '..')
const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8')) as { headers: Rule[]; rewrites: Rule[] }
const PUBLIC_PAGES = ['/', '/privacy']
const PRIVATE = ['/app', '/app/clients/5', '/dashboard', '/login', '/register', '/manage', '/visitor/visits',
  '/questionnaire', '/review', '/unsubscribe', '/client/portal', '/payment/return', '/gift/return', '/embed/booking/x',
  '/booking/linia', '/waitlist/offer']

const applies = (rule: Rule, host: string, path: string) =>
  new RegExp(`^${rule.source}$`).test(path)
  && (rule.has ?? []).every(c => c.type !== 'host' || c.value === host)
  && !(rule.missing ?? []).some(c => c.type === 'host' && c.value === host)
const robotsTag = (host: string, path: string) =>
  vercel.headers.filter(rule => applies(rule, host, path)).flatMap(rule => rule.headers ?? [])
    .filter(h => h.key === 'X-Robots-Tag').map(h => h.value)
const rewrite = (host: string, path: string) => vercel.rewrites.find(rule => applies(rule, host, path))?.destination

describe('closed now, ready to open', () => {
  it.each(['xtrix-crm.vercel.app', 'www.xtrix.cz', 'xtrix-crm-git-feature.vercel.app'])('%s is closed always', (host) => {
    for (const path of [...PUBLIC_PAGES, ...PRIVATE]) expect(robotsTag(host, path), path).toContain('noindex, nofollow')
    expect(rewrite(host, '/robots.txt')).toBe('/robots-closed.txt')
  })

  it('xtrix.cz is still closed', () => {
    for (const path of PUBLIC_PAGES) expect(robotsTag('xtrix.cz', path), path).toContain('noindex, nofollow')
    expect(rewrite('xtrix.cz', '/robots.txt')).toBe('/robots-closed.txt')
  })

  it('private pages stay out of the index on xtrix.cz whatever the switch', () => {
    const rules = vercel.headers.filter(rule => !(rule.has ?? []).some(c => c.type === 'host'))
    for (const path of PRIVATE) {
      expect(rules.filter(rule => applies(rule, 'xtrix.cz', path)).flatMap(rule => rule.headers ?? [])
        .some(h => h.key === 'X-Robots-Tag'), path).toBe(true)
    }
    for (const path of PUBLIC_PAGES) {
      expect(rules.filter(rule => applies(rule, 'xtrix.cz', path)).flatMap(rule => rule.headers ?? [])
        .some(h => h.key === 'X-Robots-Tag'), path).toBe(false)
    }
  })

  it('/price goes to its own password-protected page, not the app', () => {
    expect(rewrite('xtrix.cz', '/price')).toBe('https://price.xtrix.cz/price')
    expect(rewrite('xtrix.cz', '/price/app.js')).toBe('https://price.xtrix.cz/price/app.js')
    expect(rewrite('xtrix.cz', '/prices')).toBe('/index.html')
  })

  it('/portfolio goes to its own password-protected page, pictures included', () => {
    expect(rewrite('xtrix.cz', '/portfolio')).toBe('https://portfolio.xtrix.cz/portfolio')
    expect(rewrite('xtrix.cz', '/portfolio/')).toBe('https://portfolio.xtrix.cz/portfolio/$1')
    expect(rewrite('xtrix.cz', '/portfolio/app.js')).toBe('https://portfolio.xtrix.cz/portfolio/$1')
    expect(rewrite('xtrix.cz', '/portfolio/img/11-nodra/01-storefront-home.jpg')).toBe('https://portfolio.xtrix.cz/portfolio/$1')
    expect(rewrite('xtrix.cz', '/portfolios')).toBe('/index.html')
  })

  it('robots.txt and sitemap.xml are real files, not the app', () => {
    expect(readFileSync(resolve(root, 'public/robots-closed.txt'), 'utf8')).toMatch(/User-agent: \*\s+Disallow: \/\s*$/)
    const open = readFileSync(resolve(root, 'public/robots-open.txt'), 'utf8')
    expect(open).toContain('Sitemap: https://xtrix.cz/sitemap.xml')
    for (const path of ['/app/', '/dashboard', '/embed/']) expect(open).toContain(`Disallow: ${path}`)
    expect(existsSync(resolve(root, 'public/robots.txt'))).toBe(false) // a static file would win over the host rewrite
    expect(vercel.rewrites.findIndex(rule => rule.source === '/robots.txt'))
      .toBeLessThan(vercel.rewrites.findIndex(rule => rule.destination === '/index.html'))
    const locs = [...readFileSync(resolve(root, 'public/sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
    expect(locs).toEqual(PUBLIC_PAGES.map(path => `https://xtrix.cz${path === '/' ? '/' : path}`))
  })
})
