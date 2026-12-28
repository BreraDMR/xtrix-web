import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import api from '../../api/client'
import { apiErrorStatus } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useMessageRoutes, useSalonSms } from '../../hooks/useSalonSms'
import { useTranslation } from '../../hooks/useTranslation'
import { useAuthStore } from '../../store/authStore'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'
import MessageRoutes from './MessageRoutes'
import { channelNames } from './messagingNames'
import SmsPacks, { SmsPaymentNotice } from './SmsPacks'

type Catalog = Schema<'MessagingCatalogOut'>
type Channel = Schema<'MessageChannelOut'>

const providerNames: Record<string, string> = { twilio: 'Twilio' }
const forbidden = (error: unknown) => apiErrorStatus(error) === 403

// What Xtrix sends and what it costs (K1). The salon's owner also picks the channels here and buys SMS;
// everyone else gets the catalog to read.
export default function MessagingCatalog() {
  const { t, locale } = useTranslation()
  const catalog = useQuery<Catalog>({
    queryKey: ['messaging-catalog'],
    queryFn: async () => (await api.get<Catalog>('/offers/messaging')).data,
    staleTime: 10 * 60 * 1000,
  })
  const owner = useAuthStore((state) => state.user?.role === 'business_owner')
  const routes = useMessageRoutes(owner)
  const { sms, payment } = useSalonSms(owner)
  if (catalog.isLoading) return <LoadingSpinner />
  if (catalog.isError || !catalog.data) return <QueryError retry={catalog.refetch} />

  const intlLocale = locale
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

  const cardText = 'mt-3 text-sm text-[var(--workspace-muted)]'

  return <div className="grid grid-cols-1 gap-6">
    <p className="text-sm text-[var(--workspace-muted)]">{t('messaging.intro')}</p>
    <SmsPaymentNotice payment={payment} />
    {routes.isError && !forbidden(routes.error) && <QueryError retry={routes.refetch} />}
    {routes.isLoading ? <LoadingSpinner /> : <MessageRoutes kinds={catalog.data.kinds} routes={routes.data} sms={sms.data} />}
    {sms.data ? <SmsPacks sms={sms.data} />
      : sms.isLoading ? <LoadingSpinner />
        : sms.isError && !forbidden(sms.error) && <QueryError retry={sms.refetch} />}
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {catalog.data.channels.map((channel) => <article key={channel.channel} className="ui-card flex min-w-0 flex-col p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-[var(--workspace-ink)]">{channelName(channel.channel)}</h2>
        {channel.billing === 'included' && <p className={cardText}>{t('messaging.included')}</p>}
        {channel.billing === 'prepaid_packs' && <p className={cardText}>{t('messaging.smsPacks')}</p>}
        {channel.billing === 'provider_account' && channel.provider && <p className={cardText}>
          {t('messaging.providerAccount').split('{provider}').join(providerNames[channel.provider] ?? channel.provider)}
        </p>}
        {costLines(channel).length > 0 && <>
          <p className="mt-3 text-sm font-medium text-[var(--workspace-ink)]">
            {t(channel.billing === 'prepaid_packs' ? 'messaging.perSms' : 'messaging.perMessage')}
          </p>
          <ul className="mt-1 grid gap-1 text-sm text-[var(--workspace-ink)]">
            {costLines(channel).map((line) => <li key={line.key}>{line.country}: {line.price}</li>)}
          </ul>
        </>}
        {channel.provider_fee && <p className="mt-2 text-sm text-[var(--workspace-muted)]">
          {t('messaging.providerFee').replace('{fee}', money(channel.provider_fee.price, channel.provider_fee.currency))}
        </p>}
        {channel.channel === 'whatsapp' && <p className="mt-2 text-[13px] text-[var(--workspace-muted)]">{t('messaging.whatsappWindow')}</p>}
      </article>)}
    </div>
    <p className="text-sm text-[var(--workspace-muted)]">
      {t('messaging.howToBuy')}{' '}
      <Link to="/app/business" className="font-medium text-[var(--workspace-accent)] underline underline-offset-4">{t('messaging.howToBuyLink')}</Link>
    </p>
  </div>
}
