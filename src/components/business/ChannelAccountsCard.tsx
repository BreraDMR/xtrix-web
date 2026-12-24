import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import StatusBadge, { type StatusTone } from '../../ui/StatusBadge'
import WhatsAppTemplatesForm from './WhatsAppTemplatesForm'

type Accounts = Schema<'ChannelAccountsOut'>
type Account = Schema<'ChannelAccountOut'>
type Provider = Schema<'ChannelProviderOut'>
type TestResult = Schema<'ChannelAccountTestOut'>

// keys typed once and never shown again: these fields hide what is typed
const SECRET_FIELDS = new Set(['password', 'auth_token', 'bot_token', 'application_token', 'access_token', 'app_secret'])
const STATUS_TONE: Record<string, StatusTone> = { verified: 'success', unverified: 'warning', failed: 'danger' }
const ACCOUNTS_KEY = ['channel-accounts']
// names from the api; an unknown one shows as it is
const label = (prefix: string, value: string) => `channels.${prefix}.${value}` as TranslationKey
// C8 until the Google app review (C0): Gmail is the salon's SMTP at Google with an app password
const GMAIL = 'email:gmail'
const GMAIL_SMTP = { host: 'smtp.gmail.com', port: '587' }

// The salon's own SMTP, Twilio number, Telegram bot or Instagram account (C12). Client messages leave through an account only
// after the owner's test message went through; until then the platform sends as before.
export default function ChannelAccountsCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const accounts = useQuery<Accounts>({
    queryKey: ACCOUNTS_KEY,
    queryFn: async () => (await api.get<Accounts>('/channels/accounts')).data,
    retry: false,
  })
  const providers = useQuery<Provider[]>({
    queryKey: ['channel-providers'],
    queryFn: async () => (await api.get<Provider[]>('/channels/providers')).data,
    enabled: Boolean(accounts.data?.keys_available),
  })
  const [choice, setChoice] = useState('')
  const [sender, setSender] = useState('')
  const [credentials, setCredentials] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  if (!accounts.data?.keys_available) return null
  const gmail = choice === GMAIL
  const provider = providers.data?.find((p) => `${p.channel}:${p.provider}` === (gmail ? 'email:smtp' : choice))
  const canGmail = Boolean(providers.data?.some((p) => p.channel === 'email' && p.provider === 'smtp'))

  const refresh = () => queryClient.invalidateQueries({ queryKey: ACCOUNTS_KEY })

  const pick = (value: string) => {
    setChoice(value)
    setCredentials({})
    setError('')
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!provider) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const keys = gmail
        // Google shows the app password in groups of four; the spaces are not part of it
        ? { ...GMAIL_SMTP, username: sender.trim(), password: (credentials.password ?? '').replace(/\s+/g, '') }
        : Object.fromEntries(provider.credential_fields.map((field) => [field, credentials[field] ?? '']))
      await api.put('/channels/accounts', {
        channel: provider.channel, provider: provider.provider, sender: sender.trim(), credentials: keys,
      })
      // the keys leave the browser's memory as soon as the server has them
      setChoice('')
      setSender('')
      setCredentials({})
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('channels.saveFailed')))
    } finally {
      setBusy(false)
    }
  }

  const test = async (account: Account) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const { data } = await api.post<TestResult>(`/channels/accounts/${account.id}/test`)
      if (data.result === 'sent') setNotice(t('channels.test.sent'))
      else if (data.result === 'captured') setNotice(t('channels.test.captured'))
      else setError(`${t('channels.test.notSent')} ${data.error ?? data.result}`)
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('channels.test.failed')))
    } finally {
      setBusy(false)
    }
  }

  // C11: the owner's own Telegram account connected to the salon's bot
  const business = async (account: Account, accept: boolean) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      if (accept) await api.post(`/channels/accounts/${account.id}/telegram-business/accept`)
      else await api.delete(`/channels/accounts/${account.id}/telegram-business`)
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('channels.business.failed')))
    } finally {
      setBusy(false)
    }
  }

  const remove = async (account: Account) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await api.delete(`/channels/accounts/${account.id}`)
      await refresh()
    } catch (err) {
      setError(apiErrorMessage(err, t('channels.removeFailed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('channels.title')}</h2>
      <p className="mb-4 max-w-2xl text-sm text-[var(--workspace-muted)]">{t('channels.hint')}</p>

      {accounts.data.accounts.length > 0 && (
        <ul className="mb-5 grid gap-2">
          {accounts.data.accounts.map((account) => (
            <li key={account.id}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-[var(--workspace-line)] p-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[var(--workspace-ink)]">
                  {t(label('channel', account.channel), account.channel)} · {t(label('provider', account.provider), account.provider)}
                </p>
                <p className="break-all text-sm text-[var(--workspace-muted)]">{account.sender}</p>
                {account.status === 'failed' && account.last_error && (
                  <p className="text-xs text-[var(--tint-red-ink)]">{account.last_error}</p>
                )}
                {account.delivery_report_url && (
                  <div className="mt-2 grid gap-1">
                    <label htmlFor={`channel-report-${account.id}`} className="text-xs text-[var(--workspace-muted)]">
                      {t(account.provider === 'twilio' ? 'channels.webhookUrl'
                        : account.provider === 'meta_instagram' ? 'channels.instagramWebhookUrl' : 'channels.reportUrl')}
                    </label>
                    <Input id={`channel-report-${account.id}`} readOnly value={account.delivery_report_url}
                      onFocus={(event) => event.currentTarget.select()} />
                  </div>
                )}
                {account.webhook_verify_token && (
                  <div className="mt-2 grid gap-1">
                    <label htmlFor={`channel-verify-${account.id}`} className="text-xs text-[var(--workspace-muted)]">
                      {t('channels.verifyToken')}
                    </label>
                    <Input id={`channel-verify-${account.id}`} readOnly value={account.webhook_verify_token}
                      onFocus={(event) => event.currentTarget.select()} />
                  </div>
                )}
                {account.channel === 'telegram' && (
                  <TelegramBusiness account={account} busy={busy} onAccept={() => business(account, true)}
                    onForget={() => business(account, false)} />
                )}
                {account.channel === 'whatsapp' && account.provider === 'twilio' && (
                  <WhatsAppTemplatesForm account={account} onSaved={refresh} />
                )}
              </div>
              <StatusBadge tone={STATUS_TONE[account.status] ?? 'neutral'} dot>
                {t(label('status', account.status), account.status)}
              </StatusBadge>
              <div className="flex gap-2">
                <Button variant="secondary" disabled={busy} onClick={() => test(account)}>
                  {t('channels.test.button')}
                </Button>
                <Button variant="quiet" disabled={busy} onClick={() => remove(account)}>
                  {t('channels.remove')}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={save} className="grid max-w-xl gap-3">
        <div className="grid gap-1">
          <label htmlFor="channel-choice" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('channels.choose')}
          </label>
          <Select id="channel-choice" value={choice} onChange={(event) => pick(event.target.value)}>
            <option value="">{t('channels.choosePlaceholder')}</option>
            {(providers.data ?? []).map((p) => (
              <option key={`${p.channel}:${p.provider}`} value={`${p.channel}:${p.provider}`}>
                {t(label('channel', p.channel), p.channel)} · {t(label('provider', p.provider), p.provider)}
              </option>
            ))}
            {canGmail && <option value={GMAIL}>{t('channels.channel.email')} · {t('channels.provider.gmail')}</option>}
          </Select>
        </div>
        {provider && (
          <>
            <div className="grid gap-1">
              <label htmlFor="channel-sender" className="text-sm font-medium text-[var(--workspace-ink)]">
                {t('channels.sender')}
              </label>
              <Input id="channel-sender" value={sender} required autoComplete="off"
                placeholder={t(label('senderHint', provider.channel), '')}
                onChange={(event) => setSender(event.target.value)} />
            </div>
            {gmail && (
              <>
                <p className="text-sm text-[var(--workspace-muted)]">{t('channels.gmailHint')}</p>
                <div className="grid gap-1">
                  <label htmlFor="channel-gmail-password" className="text-sm font-medium text-[var(--workspace-ink)]">
                    {t('channels.field.gmailAppPassword')}
                  </label>
                  <Input id="channel-gmail-password" required autoComplete="off" type="password"
                    value={credentials.password ?? ''}
                    onChange={(event) => setCredentials({ password: event.target.value })} />
                </div>
              </>
            )}
            {!gmail && provider.credential_fields.map((field) => (
              <div key={field} className="grid gap-1">
                <label htmlFor={`channel-${field}`} className="text-sm font-medium text-[var(--workspace-ink)]">
                  {t(label('field', field), field)}
                </label>
                <Input id={`channel-${field}`} required autoComplete="off"
                  type={SECRET_FIELDS.has(field) ? 'password' : 'text'}
                  value={credentials[field] ?? ''}
                  onChange={(event) => setCredentials({ ...credentials, [field]: event.target.value })} />
              </div>
            ))}
            <p className="text-xs text-[var(--workspace-muted)]">{t('channels.keysHidden')}</p>
            <div>
              <Button type="submit" disabled={busy}>{t('channels.save')}</Button>
            </div>
          </>
        )}
      </form>
      {notice && <p role="status" className="mt-3 text-sm text-[var(--workspace-muted)]">{notice}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}

function TelegramBusiness({ account, busy, onAccept, onForget }: {
  account: Account, busy: boolean, onAccept: () => void, onForget: () => void
}) {
  const { t } = useTranslation()
  const business = account.telegram_business
  if (!business) {
    return <p className="mt-2 text-xs text-[var(--workspace-muted)]">{t('channels.business.howTo')}</p>
  }
  const who = business.username ? `${business.name} (@${business.username})` : business.name
  return (
    <div className="mt-2 grid gap-2 rounded-md bg-[var(--workspace-accent-soft)] p-2 text-sm">
      <p className="text-[var(--workspace-ink)]">
        {t(business.status === 'pending' ? 'channels.business.pending' : 'channels.business.active').replace('{who}', who)}
      </p>
      {business.status === 'active' && !business.can_reply && (
        <p className="text-xs text-[var(--tint-red-ink)]">{t('channels.business.cannotReply')}</p>
      )}
      <div className="flex gap-2">
        {business.status === 'pending' && (
          <Button variant="secondary" disabled={busy} onClick={onAccept}>{t('channels.business.accept')}</Button>
        )}
        <Button variant="quiet" disabled={busy} onClick={onForget}>
          {t(business.status === 'pending' ? 'channels.business.reject' : 'channels.business.disconnect')}
        </Button>
      </div>
    </div>
  )
}
