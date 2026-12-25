import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'

import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import LoadingSpinner from '../components/LoadingSpinner'
import { GOOGLE_CALENDAR_KEY } from '../hooks/useGoogleCalendar'
import { useTranslation } from '../hooks/useTranslation'
import Card from '../ui/Card'

// H3: Google sends the master back here (GOOGLE_CALENDAR_REDIRECT_URI) with a one-time code and the signed
// state. The api finishes the connection; then back to the settings card. "No" on the Google page comes as ?error=.
export default function GoogleCalendarReturn() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [params] = useSearchParams()
  const code = params.get('code') ?? ''
  const state = params.get('state') ?? ''
  const refused = !code || !state
  const [error, setError] = useState('')
  const sent = useRef(false)

  useEffect(() => {
    // the code works once: a second render (StrictMode, a re-mount) must not send it again
    if (refused || sent.current) return
    sent.current = true
    api.post('/users/me/google-calendar/callback', { code, state })
      .then(async () => {
        await queryClient.invalidateQueries({ queryKey: GOOGLE_CALENDAR_KEY })
        navigate('/app/settings#settings-google-calendar', { replace: true })
      })
      .catch((err) => setError(apiErrorMessage(err, t('settings.googleCalendar.failed'))))
  }, [code, state, refused, navigate, queryClient, t])

  const problem = refused ? t('settings.googleCalendar.notConnected') : error
  return (
    <Card className="mx-auto max-w-lg p-5 sm:p-6">
      <h1 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-3">{t('settings.googleCalendar.title')}</h1>
      {problem ? (
        <>
          <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{problem}</p>
          <Link to="/app/settings" className="mt-3 inline-block text-sm text-[var(--workspace-accent)] hover:underline">
            {t('settings.googleCalendar.back')}
          </Link>
        </>
      ) : <LoadingSpinner />}
    </Card>
  )
}
