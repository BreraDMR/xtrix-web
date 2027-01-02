import type { OfferCatalogOut } from '../api/types'
import type { Locale } from '../store/localeStore'
import type { TranslationKey } from '../i18n/translations'
import { translate } from '../i18n/runtime'
import { offerName } from '../components/subscription/offerName'
import { SITE_ORIGIN } from '../hooks/usePageMeta'

// schema.org JSON-LD of the home page (XT-1218), saved into its ready HTML. Prices come from the same /offers
// the pricing cards show, fetched at build time; without them no offers are claimed. Nothing the product does
// not have (ratings, reviews, client counts) and no address or IČO until the company details are ready (XT-1008).
export function structuredData(locale: Locale, path: string, catalog: OfferCatalogOut | null) {
  const t = (key: TranslationKey) => translate(key, locale) ?? key
  const home = `${SITE_ORIGIN}/`
  const organization = { '@type': 'Organization', '@id': `${home}#organization`, name: 'Xtrix', url: home }
  const website = { '@type': 'WebSite', '@id': `${home}#website`, name: 'Xtrix', url: home, inLanguage: locale, publisher: { '@id': organization['@id'] } }
  const products = [['crm', t('landing.pricing.crm_tab')], ['ai', t('landing.pricing.ai_tab')]] as const
  const offers = catalog?.offers && products.flatMap(([product, label]) => catalog.offers!
    .filter(offer => offer.product === product && offer.status === 'approved')
    .sort((a, b) => Number(a.price) - Number(b.price))
    .map(offer => ({
      '@type': 'Offer',
      name: `${label} — ${offerName(offer, t)}`,
      price: String(offer.price),
      priceCurrency: offer.currency,
      priceSpecification: {
        '@type': 'UnitPriceSpecification', price: String(offer.price), priceCurrency: offer.currency,
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
      },
      url: `${SITE_ORIGIN}${path}#pricing`,
    })))
  const application = {
    '@type': 'SoftwareApplication', '@id': `${home}#software`, name: 'Xtrix', url: `${SITE_ORIGIN}${path}`,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: locale,
    description: t('landing.hero.subtitle'), publisher: { '@id': organization['@id'] },
    ...(offers ? { offers } : {}),
  }
  return { '@context': 'https://schema.org', '@graph': [organization, website, application] }
}

// JSON inside <script>: "<" as \u003c, so no text from the catalog can close the tag
export function jsonLdScript(data: unknown) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}
