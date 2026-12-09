import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

const TELEGRAM_KEY = ['telegram-me'] as const

// Links this account's Telegram chat to the Xtrix service bot through a one-time t.me link.
export default function TelegramCard() {
  const { t } = useTranslation()
  const status = useQuery<Schema<'TelegramStatusOut'>>({
    queryKey: TELEGRAM_KEY,
    queryFn: async () => (await api.get<Schema<'TelegramStatusOut'>>('/telegram/me')).data,
    retry: false,
  })
  const [link, setLink] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // turning login codes on or off: the bot sent a code, waiting for it here
  const [pending, setPending] = useState<boolean | null>(null)
  const [code, setCode] = useState('')

  // no bot on this server: nothing to offer
  if (!status.data?.bot_username) return null
  const current = status.data

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(apiErrorMessage(err, t('settings.telegram.failed')))
    } finally {
      setBusy(false)
    }
  }

  const makeLink = () => run(async () => {
    const { data } = await api.post<Schema<'TelegramLinkOut'>>('/telegram/link')
    setLink(data.url)
  })
  const check = () => run(async () => {
    const { data } = await status.refetch()
    if (data?.linked) setLink(null)
  })
  const askCode = (enabled: boolean) => run(async () => {
    await api.post('/telegram/2fa/code')
    setCode('')
    setPending(enabled)
  })
  const confirmCode = () => run(async () => {
    if (pending === null) return
    await api.put<Schema<'TelegramLoginCodesOut'>>('/telegram/2fa', { enabled: pending, code: code.trim() })
    setPending(null)
    setCode('')
    await status.refetch()
  })
  const unlink = () => run(async () => {
    await api.delete('/telegram/me')
    await status.refetch()
  })

  return (
    <Card id="settings-telegram" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-3">{t('settings.telegram.title')}</h2>
      {current.linked ? (
        <div className="grid max-w-md gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-[var(--workspace-ink)]">
              {current.username ? t('settings.telegram.linkedAs').replace('{username}', current.username) : t('settings.telegram.linked')}
            </p>
            {/* while login codes are on, this chat is the second factor and stays linked */}
            {!current.login_codes && (
              <Button variant="secondary" disabled={busy} onClick={unlink}>{t('settings.telegram.unlink')}</Button>
            )}
          </div>
          <p className="text-sm text-[var(--workspace-muted)]">
            {current.login_codes ? t('settings.telegram.codesOn') : t('settings.telegram.codesHint')}
          </p>
          {pending === null ? (
            <div>
              <Button variant={current.login_codes ? 'secondary' : 'primary'} disabled={busy} onClick={() => askCode(!current.login_codes)}>
                {current.login_codes ? t('settings.telegram.turnOff') : t('settings.telegram.turnOn')}
              </Button>
            </div>
          ) : (
            <form className="grid gap-2" onSubmit={(e) => { e.preventDefault(); void confirmCode() }}>
              <p className="text-sm text-[var(--workspace-muted)]">{t('settings.telegram.codeSent')}</p>
              <label htmlFor="telegram-code" className="text-sm font-medium text-[var(--workspace-ink)]">{t('settings.telegram.codeLabel')}</label>
              <input
                id="telegram-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                pattern="[0-9]{6}"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                className="ui-input w-40 tracking-widest"
              />
              <div className="flex gap-2">
                <Button type="submit" disabled={busy || code.length !== 6}>{t('settings.telegram.confirm')}</Button>
                <Button type="button" variant="secondary" disabled={busy} onClick={() => { setPending(null); setCode('') }}>
                  {t('settings.telegram.cancel')}
                </Button>
              </div>
            </form>
          )}
        </div>
      ) : (
        <div className="grid max-w-md gap-3">
          <p className="text-sm text-[var(--workspace-muted)]">{t('settings.telegram.hint')}</p>
          {link ? (
            <>
              <a href={link} target="_blank" rel="noopener noreferrer" className="ui-button w-fit">{t('settings.telegram.open')}</a>
              <p className="text-sm text-[var(--workspace-muted)]">{t('settings.telegram.pressStart')}</p>
              <div>
                <Button variant="secondary" disabled={busy} onClick={check}>{t('settings.telegram.check')}</Button>
              </div>
            </>
          ) : (
            <div>
              <Button disabled={busy} onClick={makeLink}>{t('settings.telegram.link')}</Button>
            </div>
          )}
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
