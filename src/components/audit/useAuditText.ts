import { INTL_LOCALE } from '../booking/intl'
import { useMyBusiness } from '../../hooks/useMyBusiness'
import { useTranslation } from '../../hooks/useTranslation'
import { useLabels } from '../../i18n/labels'
import type { TranslationKey } from '../../i18n/translations'
import type { AuditNames } from './useAuditPeople'

// Labels for the business journal, shared by the journal page and a visit's history.
// Actions and fields follow EVENT_CATALOG in api app/api/core/audit_service.py (W79).
export type AuditTextEvent = { action: string; changes?: Record<string, unknown> | null }

export const ACTION_KEYS: Record<string, TranslationKey> = {
  'visit.created': 'audit.action.visitCreated',
  'visit.updated': 'audit.action.visitUpdated',
  'visit.moved': 'audit.action.visitMoved',
  'visit.cancelled': 'audit.action.visitCancelled',
  'visit.rescheduled': 'audit.action.visitRescheduled',
  'visit.deleted': 'audit.action.visitDeleted',
  'visit.restored': 'audit.action.visitRestored',
  'visit.no_show': 'audit.action.visitNoShow',
  'visit.no_show_reverted': 'audit.action.visitNoShowReverted',
  'client.no_show_rule_applied': 'audit.action.clientNoShowRule',
  'client.online_booking_blocked': 'audit.action.clientBookingBlocked',
  'client.online_booking_unblocked': 'audit.action.clientBookingUnblocked',
  'client.deposit_required': 'audit.action.clientDepositRequired',
  'client.deposit_unrequired': 'audit.action.clientDepositUnrequired',
  'visit.repriced': 'audit.action.visitRepriced',
  'visit.price_corrected': 'audit.action.visitPriceCorrected',
  'visit.settlement_entry_recorded': 'audit.action.visitSettlementEntryRecorded',
  'business.legacy_visit_currency_confirmed': 'audit.action.legacyVisitCurrencyConfirmed',
  'business.auto_export_sent': 'audit.action.autoExportSent',
  'payment.paid': 'audit.action.paymentPaid',
  'payment.failed': 'audit.action.paymentFailed',
  'payment.refunded': 'audit.action.paymentRefunded',
  'questionnaire.submitted': 'audit.action.questionnaireSubmitted',
  'questionnaire.viewed': 'audit.action.questionnaireViewed',
  'questionnaire.downloaded': 'audit.action.questionnaireDownloaded',
  'client.updated': 'audit.action.clientUpdated',
  'visit.tip_changed': 'audit.action.visitTipChanged',
  'client.erased': 'audit.action.clientErased',
  'business.owner_added': 'audit.action.ownerAdded',
  'business.owner_removed': 'audit.action.ownerRemoved',
  'business.super_owner_changed': 'audit.action.superOwnerChanged',
}

const ROLE_KEYS: Record<string, TranslationKey> = {
  admin: 'audit.role.admin',
  business_owner: 'audit.role.businessOwner',
  specialist: 'audit.role.specialist',
  employee: 'audit.role.employee',
  system: 'audit.role.system',
  guest: 'audit.role.guest',
}

const FIELD_KEYS: Record<string, TranslationKey> = {
  status: 'audit.field.status',
  date_start: 'audit.field.dateStart',
  date_end: 'audit.field.dateEnd',
  service_id: 'audit.field.serviceId',
  service_name: 'audit.field.serviceName',
  specialist_id: 'audit.field.specialistId',
  price: 'audit.field.price',
  payment_method: 'audit.field.paymentMethod',
  items: 'audit.field.items',
  items_count: 'audit.field.itemsCount',
  full_name: 'audit.field.fullName',
  birth_date: 'audit.field.birthDate',
  gender: 'audit.field.gender',
  contact_phone: 'audit.field.contactPhone',
  contact_email: 'audit.field.contactEmail',
  location_lat: 'audit.field.locationLat',
  location_lon: 'audit.field.locationLon',
  language: 'audit.field.language',
  amount: 'audit.field.amount',
  currency: 'audit.field.currency',
  provider: 'audit.field.provider',
  provider_event_id: 'audit.field.providerEventId',
  refund_id: 'audit.field.refundId',
  version: 'audit.field.version',
  fields_count: 'audit.field.fieldsCount',
  answered_count: 'audit.field.answeredCount',
  visit_id: 'audit.field.visitId',
  file: 'audit.field.file',
  attachment_id: 'audit.field.attachmentId',
  photo_url: 'audit.field.photoUrl',
  note: 'audit.field.note',
  currency_snapshot: 'audit.field.currency',
  correction_id: 'audit.field.correctionId',
  prior_payment_action: 'audit.field.priorPaymentAction',
  entry_id: 'audit.field.entryId',
  kind: 'audit.field.entryKind',
  updated_visits: 'audit.field.updatedVisits',
  late_cancel: 'audit.field.lateCancel',
  no_show_count: 'audit.field.noShowCount',
  tag_added: 'audit.field.tagAdded',
  online_booking_blocked: 'audit.field.onlineBookingBlocked',
  tip_amount: 'audit.field.tipAmount',
  contacts: 'audit.field.contacts',
  anonymised: 'audit.field.anonymised',
  files: 'audit.field.filesRemoved',
  owner_user_id: 'audit.field.ownerUserId',
  previous_owner_user_id: 'audit.field.previousOwnerUserId',
}

// Enum values the API stores as codes; anything new still falls back to the raw code.
const VALUE_KEYS: Record<string, Record<string, TranslationKey>> = {
  kind: {
    charge: 'audit.value.charge',
    manual_receipt: 'audit.value.manualReceipt',
    manual_refund: 'audit.value.manualRefund',
  },
  prior_payment_action: {
    refund_due: 'audit.value.refundDue',
    retained: 'audit.value.retained',
  },
  file: {
    pdf: 'audit.value.filePdf',
    attachment: 'audit.value.fileAttachment',
  },
}

function scalarText(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? '✓' : '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

// ids of people and services that hold a name (XT-1196)
const USER_FIELDS = new Set(['specialist_id', 'owner_user_id', 'previous_owner_user_id'])

export function useAuditText(names?: AuditNames) {
  const { t, locale } = useTranslation()
  const { visitStatus } = useLabels()
  const { data: business } = useMyBusiness()

  const formatDateTime = (value: string) =>
    new Intl.DateTimeFormat(INTL_LOCALE[locale], {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: business?.timezone || undefined,
    }).format(new Date(value))

  const actionLabel = (action: string) => {
    const key = ACTION_KEYS[action]
    return key ? t(key) : action
  }

  const roleLabel = (role: string | null | undefined) => {
    if (!role) return ''
    const key = ROLE_KEYS[role]
    return key ? t(key) : role
  }

  const fieldLabel = (field: string) => {
    const key = FIELD_KEYS[field]
    return key ? t(key) : field
  }

  const valueText = (key: string, value: unknown): string => {
    if (key === 'status' && typeof value === 'string') return visitStatus(value)
    const valueKey = typeof value === 'string' ? VALUE_KEYS[key]?.[value] : undefined
    if (valueKey) return t(valueKey)
    if ((key === 'date_start' || key === 'date_end') && typeof value === 'string') {
      const date = new Date(value)
      if (!Number.isNaN(date.getTime())) return formatDateTime(value)
    }
    if (typeof value === 'number' && USER_FIELDS.has(key)) return names?.user(value) ?? `#${value}`
    if (typeof value === 'number' && key === 'service_id') return names?.service(value) ?? `#${value}`
    if (key.endsWith('_id') && typeof value === 'number') return `#${value}`
    return scalarText(value)
  }

  const diffText = (key: string, value: unknown): string => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      const diff = value as { old?: unknown; new?: unknown }
      if ('old' in diff || 'new' in diff) {
        return `${valueText(key, diff.old)} → ${valueText(key, diff.new)}`
      }
    }
    return valueText(key, value)
  }

  const details = (event: AuditTextEvent): string => {
    const changes = event.changes
    if (!changes) return t('audit.noDetails')
    const parts: string[] = []
    const fields = changes.fields
    if (Array.isArray(fields) && fields.length > 0) {
      const label = event.action.endsWith('.created') ? 'audit.createdFields' : 'audit.fieldsChanged'
      parts.push(
        t(label).replace(
          '{fields}',
          fields.filter((field): field is string => typeof field === 'string').map(fieldLabel).join(', '),
        ),
      )
    }
    for (const [key, value] of Object.entries(changes)) {
      if (key === 'fields' || key === 'items' || key === 'note' || key === 'photo_url') continue
      // Empty optional values on creation only add noise; a diff with old/new still shows "—".
      if (value === null || value === undefined || value === '') continue
      parts.push(`${fieldLabel(key)}: ${diffText(key, value)}`)
    }
    return parts.length > 0 ? parts.join(' · ') : t('audit.noDetails')
  }

  return { formatDateTime, actionLabel, roleLabel, details }
}
