import { useState, type FormEvent } from 'react'

import { useTranslation } from '../../hooks/useTranslation'
import FormError from '../FormError'
import FormField from '../FormField'
import type { ContactDetails } from './types'
import FieldInput from '../clients/FieldInput'
import { emptyValue, type FieldShape, type FieldValue } from '../clients/fieldValue'
import { isEmailValid } from '../../utils/email'

type ContactStepProps = {
  value: ContactDetails
  onChange: (value: ContactDetails) => void
  onSubmit: () => void
  onBack: () => void
  // the salon's own fields asked in online booking (D1.4): field id -> answer
  fields?: FieldShape[]
  answers?: Record<string, unknown>
  onAnswersChange?: (answers: Record<string, unknown>) => void
}

type ContactErrors = {
  name?: string
  contact?: string
  email?: string
  phone?: string
  processing?: string
  fields?: Record<number, string>
}


const isPhoneValid = (phone: string) => {
  const clean = phone.replace(/[\s\-().]/g, '')
  return /^\+[1-9]\d{1,14}$/.test(clean) && clean.length >= 8 && clean.length <= 16
}

const inputClass =
  'ui-input'

export default function ContactStep({
  value, onChange, onSubmit, onBack, fields = [], answers = {}, onAnswersChange,
}: ContactStepProps) {
  const { t } = useTranslation()
  const [errors, setErrors] = useState<ContactErrors>({})

  const update = (patch: Partial<ContactDetails>) => {
    onChange({ ...value, ...patch })
    setErrors({})
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fullName = value.fullName.trim()
    const phone = value.phone.trim()
    const email = value.email.trim()
    const next: ContactErrors = {}

    if (!fullName) next.name = t('booking.nameRequired')
    // a phone, an email or both - at least one is needed to reach the guest
    if (!phone && !email) next.contact = t('booking.contactRequired')
    if (email && !isEmailValid(email)) next.email = t('booking.invalidEmail')
    if (phone && !isPhoneValid(phone)) next.phone = t('booking.invalidPhone')
    if (!value.processingConsent) next.processing = t('booking.processingConsentRequired')
    const missing = fields.filter((field) => field.required && emptyValue(answers[field.id] as FieldValue | undefined))
    if (missing.length > 0) {
      next.fields = Object.fromEntries(missing.map((field) => [field.id, t('booking.fieldRequired')]))
    }

    if (Object.keys(next).length > 0) {
      setErrors(next)
      return
    }

    onChange({ ...value, fullName, phone, email })
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="text-lg font-semibold">{t('booking.yourDetails')}</h2>
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('booking.contactHint')}</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <FormField label={t('field.full_name')} required error={errors.name} className="sm:col-span-2">
          <input
            name="full_name"
            value={value.fullName}
            onChange={(event) => update({ fullName: event.target.value })}
            autoComplete="name"
            maxLength={255}
            className={inputClass}
          />
        </FormField>
        <FormField label={t('field.phone')} error={errors.phone} hint={t('booking.phoneHint')}>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            value={value.phone}
            onChange={(event) => update({ phone: event.target.value })}
            autoComplete="tel"
            maxLength={50}
            className={inputClass}
          />
        </FormField>
        <FormField label={t('field.email')} error={errors.email}>
          <input
            name="email"
            type="email"
            inputMode="email"
            value={value.email}
            onChange={(event) => update({ email: event.target.value })}
            autoComplete="email"
            className={inputClass}
          />
        </FormField>
      </div>
      {errors.contact && <FormError message={errors.contact} />}

      {fields.length > 0 && (
        <div className="mt-4 space-y-3">
          {fields.map((field) => (
            <div key={field.id}>
              <FieldInput field={field} idPrefix="booking-field" value={answers[field.id] as FieldValue | undefined}
                onChange={(answer) => {
                  const next = { ...answers }
                  if (emptyValue(answer)) delete next[field.id]
                  else next[field.id] = answer
                  onAnswersChange?.(next)
                  setErrors({})
                }} />
              {errors.fields?.[field.id] && <FormError message={errors.fields[field.id]} />}
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 space-y-3">
        <div>
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={value.processingConsent}
              onChange={(event) => update({ processingConsent: event.target.checked })}
              className="mt-1"
            />
            <span>{t('booking.processingConsent')}</span>
          </label>
          {errors.processing && <FormError message={errors.processing} />}
        </div>
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={value.marketingConsent}
            onChange={(event) => update({ marketingConsent: event.target.checked })}
            className="mt-1"
          />
          <span>{t('booking.marketingConsent')}</span>
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onBack}
          className="ui-button ui-button-secondary"
        >
          {t('booking.back')}
        </button>
        <button
          type="submit"
          className="ui-button ui-button-primary"
        >
          {t('booking.continue')}
        </button>
      </div>
    </form>
  )
}
