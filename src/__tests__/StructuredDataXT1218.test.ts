// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import * as prerender from '../prerender/render'
import { translate } from '../i18n/runtime'
import type { OfferCatalogOut } from '../api/types'

// XT-1218: schema.org JSON-LD in the ready HTML of the home page - Organization, WebSite and SoftwareApplication
// with the plans in CZK from the same /offers the page shows; nothing the product does not have (ratings,
// reviews, client counts) and no company details until they are ready (XT-1008).
const SHELL = '<!doctype html><html lang="en"><head><title>Xtrix</title><script src="/boot.js"></script></head><body><div id="root"></div></body></html>'
const HOMES = [['/', 'cs'], ['/en', 'en'], ['/ru', 'ru']] as const
const offer = (code: string, product: 'crm' | 'ai', price: string, status = 'approved') => ({
  code, product, name: code, description: null, status, price, currency: 'CZK', interval: 'month',
  entitlements: { max_monthly_visits: product === 'crm' ? 100 : null, max_active_clients: null, daily_requests_limit: product === 'ai' ? 20 : null, features: [] },
})
const CATALOG = {
  pilot_mode: false, checkout_available: false, registration_requires_invitation: false, email_available: false, version: 'test',
  offers: [offer('crm_starter_czk', 'crm', '200'), offer('ai_starter_czk', 'ai', '200'), offer('crm_standard_czk', 'crm', '400'),
    offer('ai_pro_czk', 'ai', '400'), offer('crm_future_czk', 'crm', '999', 'draft')],
} as unknown as OfferCatalogOut

type Node = Record<string, unknown> & { '@type': string }
const ldBlocks = (html: string) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1])
const graph = (html: string) => {
  const blocks = ldBlocks(html)
  expect(blocks).toHaveLength(1)
  const data = JSON.parse(blocks[0]) as { '@context': string; '@graph': Node[] }
  expect(data['@context']).toBe('https://schema.org')
  return data['@graph']
}
const node = (nodes: Node[], type: string) => nodes.find(item => item['@type'] === type)
const page = (path: string, catalog: OfferCatalogOut | null = CATALOG) => prerender.fillShell(SHELL, path, prerender.renderPage(path, catalog))

beforeAll(async () => {
  await prerender.loadSiteWords()
})

describe('JSON-LD of the home page', () => {
  it.each(HOMES)('%s has Organization, WebSite and SoftwareApplication in its language', (path, locale) => {
    const nodes = graph(page(path))
    expect(node(nodes, 'Organization')).toMatchObject({ name: 'Xtrix', url: 'https://xtrix.cz/' })
    expect(node(nodes, 'WebSite')).toMatchObject({ name: 'Xtrix', url: 'https://xtrix.cz/', inLanguage: locale })
    const app = node(nodes, 'SoftwareApplication')!
    expect(app).toMatchObject({ name: 'Xtrix', applicationCategory: 'BusinessApplication', inLanguage: locale })
    expect(app.description).toBe(translate('landing.hero.subtitle', locale))
  })

  it('lists every approved plan of both products with the price and currency of /offers', () => {
    const offers = node(graph(page('/')), 'SoftwareApplication')!.offers as Node[]
    expect(offers.map(item => [item.price, item.priceCurrency])).toEqual([['200', 'CZK'], ['400', 'CZK'], ['200', 'CZK'], ['400', 'CZK']])
    expect(offers.every(item => item['@type'] === 'Offer')).toBe(true)
    // the names of the page: product and plan as the pricing cards call them
    expect(offers[0].name).toBe(`${translate('landing.pricing.crm_tab', 'cs')} — ${translate('pricing.start', 'cs')}`)
    expect(offers[3].name).toBe(`${translate('landing.pricing.ai_tab', 'cs')} — ${translate('pricing.standard', 'cs')}`)
    expect(JSON.stringify(offers)).not.toContain('999')
  })

  it('without prices at build time it claims none', () => {
    expect(node(graph(page('/', null)), 'SoftwareApplication')).not.toHaveProperty('offers')
  })

  it('says nothing the product does not have and no company details yet', () => {
    const json = ldBlocks(page('/'))[0]
    for (const claim of ['aggregateRating', 'review', 'address', 'taxID', 'vatID', 'numberOfEmployees', 'userInteractionCount']) {
      expect(json, claim).not.toContain(claim)
    }
  })

  it('cannot close its script tag early', () => {
    const catalog = { ...CATALOG, offers: [{ ...offer('crm_x_czk', 'crm', '1'), code: 'crm_</script>_czk', name: '</script><b>' }] } as unknown as OfferCatalogOut
    const html = page('/', catalog)
    expect(ldBlocks(html)).toHaveLength(1)
    expect(ldBlocks(html)[0]).not.toContain('</')
  })

  it('stays on the home page versions only', () => {
    expect(ldBlocks(page('/privacy'))).toHaveLength(0)
  })
})
