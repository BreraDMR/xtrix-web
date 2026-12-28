import type { Schema } from '../api/types'

type Routes = Schema<'MessageRoutesOut'>
type Item = Routes['items'][number]
type Option = Schema<'MessageRouteOptionOut'>
type Reason = NonNullable<Option['reason']>

export const messagingCatalog: Schema<'MessagingCatalogOut'> = {
  version: '2026-12-sms-packs',
  channels: [
    { channel: 'email', billing: 'included', provider: null, unit_costs: [], provider_fee: null },
    { channel: 'telegram', billing: 'included', provider: null, unit_costs: [], provider_fee: null },
    { channel: 'whatsapp', billing: 'provider_account', provider: 'twilio', provider_fee: { price: '0.005', currency: 'USD' },
      unit_costs: [{ country: 'CZ', currency: 'EUR', price_from: '0.0175', price_to: '0.0175', purpose: 'service' }] },
    { channel: 'sms', billing: 'prepaid_packs', provider: null, provider_fee: null,
      unit_costs: [{ country: 'CZ', currency: 'CZK', price_from: '1.30', price_to: '1.63', purpose: null }] },
  ],
  kinds: [
    { kind: 'booking_created', purpose: 'service', channels: ['email', 'telegram', 'whatsapp', 'sms'] },
    { kind: 'booking_reminder', purpose: 'service', channels: ['email', 'telegram', 'whatsapp', 'sms'] },
    { kind: 'waitlist_offer', purpose: 'service', channels: ['email', 'telegram', 'sms'] },
    { kind: 'client_portal_login', purpose: 'service', channels: ['email'] },
    { kind: 'campaign', purpose: 'marketing', channels: ['email', 'telegram'] },
  ],
}

// what stands in the way of each paid channel; null - it works
export function messageRoutes({ sms = null, whatsapp = 'whatsapp_not_connected' }: { sms?: Reason | null; whatsapp?: Reason | 'closed' | null } = {}): Routes {
  const option = (route: Option['route']): Option => {
    const block = route.startsWith('sms') ? sms : route.startsWith('whatsapp') ? whatsapp : null
    return { route, available: block === null, reason: block === 'closed' ? null : block }
  }
  const visit = (['free', 'sms_backup', 'sms', 'whatsapp_backup', 'whatsapp', 'off'] as const).map(option)
  const chosen: Record<string, Partial<Item>> = {
    booking_created: { route: 'free', options: visit, messages_30d: 120, unreachable_30d: 15 },
    booking_reminder: { route: 'sms_backup', options: visit, messages_30d: 100, unreachable_30d: 20 },
    waitlist_offer: { route: 'free', options: (['free', 'sms', 'off'] as const).map(option), messages_30d: 5 },
  }
  return { items: messagingCatalog.kinds.map((kind) => ({
    ...kind, editable: kind.kind in chosen, route: null, options: [], messages_30d: 0, unreachable_30d: 0, ...chosen[kind.kind],
  })) }
}

export const smsState: Schema<'SmsStateOut'> = {
  parts_left: 240, full_level: 1000, low: false, own_account: false, delivery_enabled: true, checkout_available: true,
  spent_30d: 64,
  packs: [
    { code: 'sms_300', parts: 300, price: '490.00', currency: 'CZK' },
    { code: 'sms_1000', parts: 1000, price: '1490.00', currency: 'CZK' },
    { code: 'sms_3000', parts: 3000, price: '4190.00', currency: 'CZK' },
    { code: 'sms_5000', parts: 5000, price: '6490.00', currency: 'CZK' },
  ],
}

export const smsLedger: Schema<'PaginatedResponse_SmsLedgerOut_'> = {
  items: [
    { id: 5, kind: 'refund', parts: 2, amount: null, currency: null, created_at: '2026-12-27T09:05:00Z' },
    { id: 4, kind: 'spend', parts: -2, amount: null, currency: null, created_at: '2026-12-27T09:00:00Z' },
    { id: 3, kind: 'grant', parts: 20, amount: null, currency: null, created_at: '2026-12-26T09:00:00Z' },
    { id: 2, kind: 'gift', parts: 50, amount: null, currency: null, created_at: '2026-12-25T09:00:00Z' },
    { id: 1, kind: 'purchase', parts: 1000, amount: '1490.00', currency: 'CZK', created_at: '2026-12-24T23:30:00Z' },
  ],
  total: 5, page: 1, per_page: 10, pages: 1,
}
