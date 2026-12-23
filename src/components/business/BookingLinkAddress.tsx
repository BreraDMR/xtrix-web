import { useEffect, useId, useState } from 'react'
import { useMutation } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage, apiErrorStatus } from '../../api/errors'
import type { PublicBookingSettingsOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import FormError from '../FormError'
import { bookingSlugPreview, validBookingSlug } from './bookingSlug'

interface BookingLinkAddressProps {
  slug: string
  onSaved: (settings: PublicBookingSettingsOut) => void
}

export default function BookingLinkAddress({ slug, onSaved }: BookingLinkAddressProps) {
  const { t } = useTranslation()
  const fieldId = useId()
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(slug)
  const [saved, setSaved] = useState(false)

  const save = useMutation<PublicBookingSettingsOut, unknown, string>({
    mutationFn: async (next) => {
      const { data } = await api.put<PublicBookingSettingsOut>('/businesses/me/public-booking', { slug: next })
      return data
    },
    onSuccess: (data) => {
      setEditing(false)
      setSaved(true)
      onSaved(data)
    },
  })

  useEffect(() => {
    if (!saved) return
    const timer = window.setTimeout(() => setSaved(false), 4000)
    return () => window.clearTimeout(timer)
  }, [saved])

  const open = () => {
    setValue(slug)
    save.reset()
    setSaved(false)
    setEditing(true)
  }

  if (!editing) {
    return (
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={open}
          className="text-sm font-medium text-[var(--workspace-accent)] underline-offset-2 hover:underline"
        >
          {t('business.publicBooking.changeAddress')}
        </button>
        {saved && <span role="status" className="text-sm text-[var(--tint-green-ink)]">{t('business.publicBooking.addressSaved')}</span>}
      </div>
    )
  }

  const next = bookingSlugPreview(value)
  const valid = validBookingSlug(next)
  const changed = next !== slug
  const typed = value.trim() !== ''
  const status = save.isError ? apiErrorStatus(save.error) : undefined

  return (
    <form
      className="mt-3 space-y-2 rounded-md border border-gray-200 p-3 dark:border-gray-700"
      onSubmit={(event) => {
        event.preventDefault()
        if (valid && changed && !save.isPending) save.mutate(next)
      }}
    >
      <label htmlFor={fieldId} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {t('business.publicBooking.address')}
      </label>
      <div className="flex min-w-0 items-center gap-1">
        <span className="hidden shrink-0 text-sm text-gray-500 sm:inline dark:text-gray-400">{window.location.origin}/booking/</span>
        <Input
          id={fieldId}
          value={value}
          maxLength={120}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setValue(event.target.value)
            if (save.isError) save.reset()
          }}
          className="min-w-0 flex-1"
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{t('business.publicBooking.addressHint')}</p>
      {typed && !valid && <FormError message={t('business.publicBooking.addressInvalid')} />}
      {valid && changed && next !== value.trim() && (
        <p className="text-xs text-gray-600 dark:text-gray-300">
          {t('business.publicBooking.addressWillBe')}{' '}
          <span className="break-all font-mono">{`${window.location.origin}/booking/${next}`}</span>
        </p>
      )}
      <p className="rounded-md bg-[var(--tint-amber)] px-3 py-2 text-sm text-[var(--tint-amber-ink)]">
        {t('business.publicBooking.addressWarning')}
      </p>
      {status === 409 && <FormError message={t('business.publicBooking.addressTaken')} />}
      {save.isError && status !== 409 && (
        <FormError message={apiErrorMessage(save.error, t('business.publicBooking.saveError'))} />
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={!valid || !changed || save.isPending}>
          {save.isPending ? t('business.publicBooking.saving') : t('business.publicBooking.saveAddress')}
        </Button>
        <Button variant="secondary" disabled={save.isPending} onClick={() => setEditing(false)}>
          {t('common.cancel')}
        </Button>
      </div>
    </form>
  )
}
