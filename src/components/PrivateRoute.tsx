import { Fragment, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../api/client'
import { useAuthStore } from '../store/authStore'
import LoadingSpinner from './LoadingSpinner'
import QueryError from './QueryError'

export default function PrivateRoute({ children }: { children: ReactNode }) {
  const { token, user, signedOut, sessionEnded, sessionRevision } = useAuthStore()
  const location = useLocation()
  const session = useQuery({
    queryKey: ['session-user', token],
    enabled: !!token && !user,
    retry: false,
    queryFn: async () => {
      const revision = useAuthStore.getState().sessionRevision
      const { data } = await api.get('/users/me')
      const current = useAuthStore.getState()
      if (!current.token || current.sessionRevision !== revision) throw new Error('Session changed')
      current.setAuth(current.token, data)
      return data
    },
  })
  if (!token) {
    // the router switches pages in a transition, so after the logout button we can still land
    // here on the old page - that's not a session that ran out, don't send them back to it
    if (signedOut) return <Navigate to="/login" replace />
    const returnTo = location.pathname + location.search + location.hash
    return <Navigate to={`/login?returnTo=${encodeURIComponent(returnTo)}${sessionEnded ? '&expired=1' : ''}`} replace />
  }
  if (!user) {
    if (session.isError) return <QueryError retry={session.refetch} />
    return <LoadingSpinner />
  }
  return <Fragment key={sessionRevision}>{children}</Fragment>
}
