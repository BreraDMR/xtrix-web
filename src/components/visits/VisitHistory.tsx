import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { LuChevronDown } from 'react-icons/lu'

import api from '../../api/client'
import type { VisitHistoryItemOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import { useAuthStore } from '../../store/authStore'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'
import { useAuditText } from '../audit/useAuditText'

// Who changed the visit, when and from where: staff edits from the journal plus the client's own
// steps by the booking link and the system's. Same readers as the journal page; loads when opened.
export default function VisitHistory({ visitId }: { visitId: number }) {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const { formatDateTime, actionLabel, roleLabel, details } = useAuditText()
  const [open, setOpen] = useState(false)
  const canRead = user?.role === 'admin' || user?.role === 'business_owner'
    || (user?.role === 'specialist' && !user.employer_id)
  const query = useQuery<VisitHistoryItemOut[]>({
    queryKey: ['visit-history', visitId],
    queryFn: async () => (await api.get<VisitHistoryItemOut[]>(`/businesses/me/audit/visits/${visitId}`)).data,
    enabled: open && canRead,
    retry: false,
  })
  if (!canRead) return null

  const who = (item: VisitHistoryItemOut) => {
    if (item.source === 'client') return t(item.via === 'online' ? 'visits.history.online' : 'visits.history.byClient')
    if (item.source === 'system') return t('audit.role.system')
    const name = item.actor_name || t('visits.history.someone')
    return item.actor_role ? `${name} · ${roleLabel(item.actor_role)}` : name
  }

  const panelId = `visit-history-${visitId}`
  return (
    <section className="rounded-md border border-[var(--workspace-line)] text-sm">
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left font-medium">
        {t('visits.history.title')}
        <LuChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div id={panelId} className="border-t border-[var(--workspace-line)] px-3 py-2">
          {query.isLoading && <LoadingSpinner size="sm" />}
          {query.isError && <QueryError retry={() => query.refetch()} />}
          {query.data && query.data.length === 0 && (
            <p className="text-[var(--workspace-muted)]">{t('visits.history.empty')}</p>
          )}
          {query.data && query.data.length > 0 && (
            <ol className="grid gap-2">
              {query.data.map((item, index) => (
                <li key={`${item.at}-${item.action}-${index}`} className="grid gap-0.5">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span className="font-medium">{actionLabel(item.action)}</span>
                    <time dateTime={item.at} className="text-xs text-[var(--workspace-muted)]">{formatDateTime(item.at)}</time>
                  </span>
                  <span className="text-xs text-[var(--workspace-muted)]">{who(item)}</span>
                  {item.changes && <span className="text-xs text-[var(--workspace-ink)]">{details(item)}</span>}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </section>
  )
}
