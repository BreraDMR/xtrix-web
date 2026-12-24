import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

const STATUS_KEY = ['two-factor-status'] as const

// the key in groups of four, easier to type into an app by hand
const groupKey = (secret: string) => secret.replace(/(.{4})(?=.)/g, '$1 ')

// W80: second factor from an authenticator app (TOTP). Login already asks for the code;
// this turns it on and off. Telegram login codes (TelegramCard) stay a separate option.
export default function AuthenticatorCard() {
  const { t } = useTranslation()
  const status = useQuery<{ is_2fa_enabled: boolean }>({
    queryKey: STATUS_KEY,
    queryFn: async () => (await api.get<{ is_2fa_enabled: boolean }>('/users/2fa/status')).data,
    retry: false,
  })
  // setting up: the QR code and key from the api; turning off: just the code form
  const [setup, setSetup] = useState<Schema<'TwoFactorSetup'> | null>(null)
  const [turningOff, setTurningOff] = useState(false)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (typeof status.data?.is_2fa_enabled !== 'boolean') return null
  const enabled = status.data.is_2fa_enabled

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(apiErrorMessage(err, t('settings.authenticator.failed')))
    } finally {
      setBusy(false)
    }
  }

  const reset = () => {
    setSetup(null)
    setTurningOff(false)
    setCode('')
    setError('')
  }

  const start = () => run(async () => {
    const { data } = await api.post<Schema<'TwoFactorSetup'>>('/users/2fa/setup')
    setCode('')
    setSetup(data)
  })
  const confirm = () => run(async () => {
    await api.post(turningOff ? '/users/2fa/disable' : '/users/2fa/enable', { token: code })
    reset()
    await status.refetch()
  })

  const codeForm = (
    <form className="grid gap-2" onSubmit={(e) => { e.preventDefault(); void confirm() }}>
      <label htmlFor="authenticator-code" className="text-sm font-medium text-[var(--workspace-ink)]">{t('settings.authenticator.codeLabel')}</label>
      <input
        id="authenticator-code"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        pattern="[0-9]{6}"
        required
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
        className="ui-input w-40 tracking-widest"
      />
      <div className="flex gap-2">
        <Button type="submit" disabled={busy || code.length !== 6}>
          {turningOff ? t('settings.authenticator.confirmOff') : t('settings.authenticator.confirmOn')}
        </Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={reset}>{t('settings.authenticator.cancel')}</Button>
      </div>
    </form>
  )

  return (
    <Card id="settings-authenticator" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-3">{t('settings.authenticator.title')}</h2>
      <div className="grid max-w-md gap-3">
        <p className="text-sm text-[var(--workspace-muted)]">
          {enabled ? t('settings.authenticator.on') : t('settings.authenticator.hint')}
        </p>
        {setup ? (
          <>
            <p className="text-sm text-[var(--workspace-ink)]">{t('settings.authenticator.scan')}</p>
            <img src={setup.qr_code} alt={t('settings.authenticator.qrAlt')} width={180} height={180} className="rounded-lg border border-[var(--workspace-line)] bg-white" />
            <div className="grid gap-1">
              <p className="text-sm text-[var(--workspace-muted)]">{t('settings.authenticator.keyLabel')}</p>
              <code className="w-fit select-all break-all rounded bg-[var(--workspace-fill)] px-2 py-1 font-mono text-sm text-[var(--workspace-ink)]">{groupKey(setup.secret)}</code>
              <p className="text-sm text-[var(--workspace-muted)]">{t('settings.authenticator.keepKey')}</p>
            </div>
            {codeForm}
          </>
        ) : turningOff ? (
          codeForm
        ) : (
          <div>
            {enabled ? (
              <Button variant="secondary" disabled={busy} onClick={() => { setCode(''); setError(''); setTurningOff(true) }}>
                {t('settings.authenticator.turnOff')}
              </Button>
            ) : (
              <Button disabled={busy} onClick={start}>{t('settings.authenticator.setUp')}</Button>
            )}
          </div>
        )}
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
