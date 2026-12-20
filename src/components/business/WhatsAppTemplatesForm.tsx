import { useState, type FormEvent } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Input from '../../ui/Input'

type Account = Schema<'ChannelAccountOut'>
type Variable = Schema<'WhatsAppTemplate'>['variables'] extends (infer V)[] | undefined ? V : never

const KINDS = ['booking_created', 'booking_reminder', 'booking_changed', 'booking_cancelled'] as const
const VARIABLES: Variable[] = ['name', 'when', 'service', 'team', 'link']
const SID = /^HX[0-9a-f]{32}$/

// C6: outside WhatsApp's 24-hour window only the salon's approved Twilio templates go. Per notification kind:
// the template's ContentSid and which values fill {{1}}, {{2}}... in order. An empty row - that kind is skipped.
export default function WhatsAppTemplatesForm({ account, onSaved }: { account: Account; onSaved: () => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const saved = account.whatsapp_templates ?? {}
  const [rows, setRows] = useState(() => Object.fromEntries(KINDS.map((kind) => [kind, {
    sid: saved[kind]?.content_sid ?? '', variables: (saved[kind]?.variables ?? []).join(', '),
  }])))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const parse = (text: string) => text.split(',').map((part) => part.trim()).filter(Boolean)
  const invalid = KINDS.filter((kind) => rows[kind].sid && (!SID.test(rows[kind].sid.trim())
    || parse(rows[kind].variables).some((name) => !VARIABLES.includes(name as Variable))))

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setDone(false)
    setBusy(true)
    const templates = Object.fromEntries(KINDS.filter((kind) => rows[kind].sid.trim()).map((kind) => [kind, {
      content_sid: rows[kind].sid.trim(), variables: parse(rows[kind].variables) as Variable[],
    }]))
    try {
      await api.put(`/channels/accounts/${account.id}/whatsapp-templates`, { templates })
      setDone(true)
      queryClient.invalidateQueries({ queryKey: ['channel-accounts'] })
      onSaved()
    } catch (err) {
      setError(apiErrorMessage(err, t('channels.whatsapp.error')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={save} className="mt-3 grid gap-2" aria-label={t('channels.whatsapp.title')}>
      <p className="text-sm font-medium text-[var(--workspace-ink)]">{t('channels.whatsapp.title')}</p>
      <p className="text-xs text-[var(--workspace-muted)]">{t('channels.whatsapp.hint')}</p>
      {KINDS.map((kind) => (
        <div key={kind} className="grid gap-2 sm:grid-cols-[10rem_1fr_1fr]">
          <span className="self-center text-sm">{t(`channels.whatsapp.kind.${kind}` as TranslationKey)}</span>
          <Input aria-label={`${t(`channels.whatsapp.kind.${kind}` as TranslationKey)}: ContentSid`} placeholder="HX…"
            value={rows[kind].sid} aria-invalid={invalid.includes(kind)}
            onChange={(e) => setRows({ ...rows, [kind]: { ...rows[kind], sid: e.target.value } })} />
          <Input aria-label={`${t(`channels.whatsapp.kind.${kind}` as TranslationKey)}: ${t('channels.whatsapp.variables')}`}
            placeholder="name, when, service" value={rows[kind].variables}
            onChange={(e) => setRows({ ...rows, [kind]: { ...rows[kind], variables: e.target.value } })} />
        </div>
      ))}
      {invalid.length > 0 && <p className="text-xs text-[var(--tint-red-ink)]">{t('channels.whatsapp.invalid')}</p>}
      {error && <p role="alert" className="text-xs text-[var(--tint-red-ink)]">{error}</p>}
      {done && <p className="text-xs text-[var(--tint-green-ink)]">{t('channels.whatsapp.saved')}</p>}
      <div><Button type="submit" variant="secondary" disabled={busy || invalid.length > 0}>{t('channels.whatsapp.save')}</Button></div>
    </form>
  )
}
