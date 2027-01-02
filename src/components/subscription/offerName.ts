import type { TranslationKey } from '../../i18n/translations'
import type { OfferOut } from '../../api/types'

// the name of a plan on the pricing cards and in the schema.org data of the home page (XT-1218)
const tierKeys: Record<string, TranslationKey> = {
  starter: 'pricing.start', standard: 'pricing.standard', pro: 'pricing.standard',
  business: 'pricing.business', large_business: 'pricing.largeBusiness',
}

export function offerName(offer: OfferOut, t: (key: TranslationKey) => string) {
  const tier = offer.code.replace(/^(crm|ai)_/, '').replace(/_czk$/, '')
  return tierKeys[tier] ? t(tierKeys[tier]) : offer.name
}
