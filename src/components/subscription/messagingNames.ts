import type { TranslationKey } from '../../i18n/translations'

export const channelNames: Record<string, TranslationKey> = {
  email: 'messaging.channel.email', telegram: 'messaging.channel.telegram',
  whatsapp: 'messaging.channel.whatsapp', sms: 'messaging.channel.sms',
}
export const kindNames: Record<string, TranslationKey> = {
  booking_created: 'messaging.kind.booking_created', booking_reminder: 'messaging.kind.booking_reminder',
  booking_changed: 'messaging.kind.booking_changed', booking_cancelled: 'messaging.kind.booking_cancelled',
  waitlist_offer: 'messaging.kind.waitlist_offer', client_portal_login: 'messaging.kind.client_portal_login',
  chat_reply: 'messaging.kind.chat_reply', campaign: 'messaging.kind.campaign',
}
