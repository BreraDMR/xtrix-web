import { useId, useState } from 'react'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'

// loose check only, the api validates the address for real
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// W84: /visitor/claim takes #invite=<token> "from a salon's invitation", but nothing in the CRM issued one.
// The invitation is bound to one email and lives 30 minutes; the api only makes it, it sends nothing,
// so the link is shown here to copy and pass on (or open at the desk).
export default function ClientVisitorInvite({ clientId, email }: { clientId: number; email?: string | null }) {
  const { t, locale } = useTranslation()
  const fid = useId()
  const [address, setAddress] = useState(email ?? '')
  const [issued, setIssued] = useState<{ link: string; expiresAt: string; email: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const clean = address.trim()
  const valid = EMAIL.test(clean)

  const create = async () => {
    if (!valid) return
    setBusy(true)
    setError('')
    setCopied(false)
    try {
      const { data } = await api.post<Schema<'ClientInviteIssueOut'>>(`/clients/${clientId}/visitor-invitations`, { email: clean })
      // the token goes in the fragment: never sent to a server or a referrer (see visitor/links.ts)
      setIssued({ link: `${window.location.origin}/visitor/claim#invite=${encodeURIComponent(data.token)}`, expiresAt: data.expires_at, email: clean })
    } catch (err) {
      setIssued(null)
      setError(apiErrorMessage(err, t('clientInvite.failed')))
    } finally {
      setBusy(false)
    }
  }

  const copy = async () => {
    if (!issued) return
    try {
      await navigator.clipboard.writeText(issued.link)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const until = issued ? new Date(issued.expiresAt).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }) : ''

  return (
    <div className="grid gap-3">
      <h2 className="text-base font-semibold text-[var(--workspace-ink)]">{t('clientInvite.title')}</h2>
      <p className="text-sm text-[var(--workspace-muted)]">{t('clientInvite.hint')}</p>
      <div className="grid gap-1">
        <label htmlFor={`${fid}-email`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('clientInvite.email')}</label>
        <input
          id={`${fid}-email`} type="email" autoComplete="off" value={address} maxLength={320}
          onChange={(e) => { setAddress(e.target.value); setIssued(null); setCopied(false) }}
          className="ui-input"
        />
      </div>
      <div>
        <Button type="button" variant="secondary" disabled={busy || !valid} onClick={() => void create()}>{t('clientInvite.create')}</Button>
      </div>
      {issued && (
        <div className="grid gap-2">
          <label htmlFor={`${fid}-link`} className="text-sm font-medium text-[var(--workspace-ink)]">{t('clientInvite.link')}</label>
          <div className="flex flex-wrap gap-2">
            <input id={`${fid}-link`} type="text" readOnly value={issued.link} onFocus={(e) => e.target.select()} className="ui-input min-w-0 flex-1" />
            <Button type="button" onClick={() => void copy()}>{t('clientInvite.copy')}</Button>
          </div>
          {copied && <p className="text-sm text-[var(--tint-green-ink)]">{t('clientInvite.copied')}</p>}
          <p className="text-sm text-[var(--workspace-muted)]">
            {t('clientInvite.terms').replace('{time}', until).replace('{email}', issued.email)}
          </p>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </div>
  )
}
