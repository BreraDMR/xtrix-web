import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'

type Catalog = Schema<'MessagingCatalogOut'>
type Channel = Schema<'MessageChannelOut'>

const channelNames: Record<string, TranslationKey> = {
  email: 'messaging.channel.email', telegram: 'messaging.channel.telegram',
  whatsapp: 'messaging.channel.whatsapp', sms: 'messaging.channel.sms',
}
const kindNames: Record<string, TranslationKey> = {
  booking_created: 'messaging.kind.booking_created', booking_reminder: 'messaging.kind.booking_reminder',
  booking_changed: 'messaging.kind.booking_changed', booking_cancelled: 'messaging.kind.booking_cancelled',
  waitlist_offer: 'messaging.kind.waitlist_offer', client_portal_login: 'messaging.kind.client_portal_login',
  chat_reply: 'messaging.kind.chat_reply', campaign: 'messaging.kind.campaign',
}
const providerNames: Record<string, string> = { twilio: 'Twilio', bulkgate: 'BulkGate' }

// Messages are paid at cost, apart from the subscription: the catalog comes from the API (K1).
export default function MessagingCatalog() {
  const { t, locale } = useTranslation()
  const catalog = useQuery<Catalog>({
    queryKey: ['messaging-catalog'],
    queryFn: async () => (await api.get<Catalog>('/offers/messaging')).data,
    staleTime: 10 * 60 * 1000,
  })
  if (catalog.isLoading) return <LoadingSpinner />
  if (catalog.isError || !catalog.data) return <QueryError retry={catalog.refetch} />

  const intlLocale = locale === 'cz' ? 'cs-CZ' : locale
  const money = (value: string, currency: string) => new Intl.NumberFormat(intlLocale, {
    style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 4,
  }).format(Number(value))
  const regions = new Intl.DisplayNames([intlLocale], { type: 'region' })
  const channelName = (channel: string) => (channelNames[channel] ? t(channelNames[channel]) : channel)

  const costLines = (channel: Channel) => (channel.unit_costs ?? []).map((cost) => {
    const price = cost.price_from === cost.price_to
      ? money(cost.price_from, cost.currency)
      : `${money(cost.price_from, cost.currency)} – ${money(cost.price_to, cost.currency)}`
    return { key: `${cost.country}-${cost.purpose ?? ''}`, country: regions.of(cost.country) ?? cost.country, price }
  })

  return <div className="grid gap-6">
    <p className="text-sm text-gray-600 dark:text-gray-300">{t('messaging.intro')}</p>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {catalog.data.channels.map((channel) => <article key={channel.channel}
        className="flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{channelName(channel.channel)}</h3>
        {channel.billing === 'included'
          ? <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{t('messaging.included')}</p>
          : <>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              {t('messaging.providerAccount').split('{provider}').join(providerNames[channel.provider ?? ''] ?? channel.provider ?? '')}
            </p>
            <p className="mt-3 text-sm font-medium text-gray-900 dark:text-white">{t('messaging.perMessage')}</p>
            <ul className="mt-1 grid gap-1 text-sm text-gray-700 dark:text-gray-200">
              {costLines(channel).map((line) => <li key={line.key}>{line.country}: {line.price}</li>)}
            </ul>
            {channel.provider_fee && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              {t('messaging.providerFee').replace('{fee}', money(channel.provider_fee.price, channel.provider_fee.currency))}
            </p>}
            {channel.channel === 'whatsapp' && <p className="mt-2 text-[13px] text-gray-500 dark:text-gray-400">{t('messaging.whatsappWindow')}</p>}
          </>}
      </article>)}
    </div>
    <section>
      <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">{t('messaging.kindsTitle')}</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead><tr className="text-gray-500 dark:text-gray-400">
            <th className="py-2 pr-4 font-medium">{t('messaging.kind')}</th>
            <th className="py-2 pr-4 font-medium">{t('messaging.purpose')}</th>
            <th className="py-2 font-medium">{t('messaging.channels')}</th>
          </tr></thead>
          <tbody>
            {catalog.data.kinds.map((kind) => <tr key={kind.kind} className="border-t border-gray-200 dark:border-gray-700">
              <td className="py-2 pr-4 text-gray-900 dark:text-white">{kindNames[kind.kind] ? t(kindNames[kind.kind]) : kind.kind}</td>
              <td className="py-2 pr-4 text-gray-700 dark:text-gray-200">
                {kind.purpose === 'marketing' ? t('messaging.purpose.marketing') : t('messaging.purpose.service')}
              </td>
              <td className="py-2 text-gray-700 dark:text-gray-200">{kind.channels.map(channelName).join(', ')}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </section>
    <p className="text-sm text-gray-600 dark:text-gray-300">
      {t('messaging.howToBuy')}{' '}
      <Link to="/app/business" className="font-medium text-[var(--workspace-accent)] underline">{t('messaging.howToBuyLink')}</Link>
    </p>
  </div>
}
