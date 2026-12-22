import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { SessionOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'

const SESSIONS_KEY = ['account-sessions'] as const

// R19: where this account is signed in. A new device also gets an email with a link here.
export default function SessionsCard() {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const sessions = useQuery<SessionOut[]>({
    queryKey: SESSIONS_KEY,
    queryFn: async () => (await api.get<SessionOut[]>('/users/me/sessions')).data,
    retry: false,
  })
  const [ending, setEnding] = useState<number | null>(null)
  const [error, setError] = useState('')

  if (!Array.isArray(sessions.data)) return null
  const when = (value: string) => new Date(value).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' })

  const end = async (id: number) => {
    setEnding(id)
    setError('')
    try {
      await api.delete(`/users/me/sessions/${id}`)
      await queryClient.invalidateQueries({ queryKey: SESSIONS_KEY })
    } catch (err) {
      setError(apiErrorMessage(err, t('settings.sessions.endFailed')))
    } finally {
      setEnding(null)
    }
  }

  return (
    <Card id="settings-sessions" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-1">{t('settings.sessions.title')}</h2>
      <p className="mb-3 text-sm text-[var(--workspace-muted)]">{t('settings.sessions.hint')}</p>
      <ul className="divide-y divide-[var(--workspace-line)]">
        {sessions.data.map((session) => (
          <li key={session.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--workspace-ink)]">
                {session.device || t('settings.sessions.unknownDevice')}
                {session.current && (
                  <span className="ml-2 rounded bg-[var(--tint-green)] px-1.5 py-0.5 text-xs text-[var(--tint-green-ink)]">
                    {t('settings.sessions.thisDevice')}
                  </span>
                )}
              </p>
              <p className="text-xs text-[var(--workspace-muted)]">
                {t('settings.sessions.signedIn').replace('{date}', when(session.signed_in_at))}
                {' · '}
                {t('settings.sessions.lastActive').replace('{date}', when(session.last_active_at))}
              </p>
            </div>
            {!session.current && (
              <Button variant="secondary" disabled={ending !== null} onClick={() => void end(session.id)}
                aria-label={`${t('settings.sessions.end')}: ${session.device || t('settings.sessions.unknownDevice')}`}>
                {ending === session.id ? t('settings.sessions.ending') : t('settings.sessions.end')}
              </Button>
            )}
          </li>
        ))}
      </ul>
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
