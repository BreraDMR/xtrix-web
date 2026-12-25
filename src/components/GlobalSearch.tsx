import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { LuCalendarPlus, LuSearch, LuUserPlus } from 'react-icons/lu'
import api from '../api/client'
import type { ClientPage, Schema } from '../api/types'
import { useTranslation } from '../hooks/useTranslation'
import Modal from '../ui/Modal'
import { INTL_LOCALE } from './booking/intl'
import LoadingSpinner from './LoadingSpinner'

const LIMIT = 5
const MIN_LENGTH = 2

// XT-1207: one search in the header (Ctrl+K / Cmd+K) over the salon's clients and visits, and the two most
// common "new" actions. Both lists come from the same endpoints as their pages, so the api keeps them to
// what this role may see in this salon; a section the role closes (clients/visits = false) is not asked for.
export default function GlobalSearch({ clients, visits, canCreate, canAddClient, onNewVisit, onOpenVisit }: {
  clients: boolean
  visits: boolean
  canCreate: boolean
  // a staff role that only views clients does not get "New client"
  canAddClient: boolean
  onNewVisit: () => void
  onOpenVisit: (id: number) => void
}) {
  const { t, locale } = useTranslation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(true)
      } else if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', keydown)
    return () => document.removeEventListener('keydown', keydown)
  }, [])
  useEffect(() => {
    const timer = setTimeout(() => setQuery(text.trim()), 250)
    return () => clearTimeout(timer)
  }, [text])

  const ready = open && query.length >= MIN_LENGTH
  const params = { q: query, page: 1, per_page: LIMIT }
  const clientRows = useQuery({
    queryKey: ['global-search', 'clients', query],
    enabled: ready && clients,
    retry: false,
    queryFn: async ({ signal }) => (await api.get<ClientPage>('/clients/', { params, signal })).data.items,
  })
  const visitRows = useQuery({
    queryKey: ['global-search', 'visits', query],
    enabled: ready && visits,
    retry: false,
    queryFn: async ({ signal }) => (await api.get<Schema<'PaginatedResponse_VisitOut_'>>('/visits/', {
      params: { ...params, sort_by: 'date_start', sort_order: 'desc' }, signal })).data.items,
  })

  const close = () => { setOpen(false); setText(''); setQuery('') }
  const go = (action: () => void) => { close(); action() }
  const when = (value: string) => new Intl.DateTimeFormat(INTL_LOCALE[locale], { dateStyle: 'medium', timeStyle: 'short' })
    .format(new Date(value))
  const row = 'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-[var(--workspace-hover)] focus-visible:bg-[var(--workspace-hover)]'
  const heading = 'px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-[var(--workspace-muted)]'
  const loading = (clientRows.isFetching || visitRows.isFetching)
  const nothing = ready && !loading && !clientRows.isError && !visitRows.isError
    && !(clientRows.data?.length) && !(visitRows.data?.length)
  const first = () => {
    const client = clientRows.data?.[0]
    if (client) return go(() => navigate(`/app/clients/${client.id}`))
    const visit = visitRows.data?.[0]
    if (visit) go(() => onOpenVisit(visit.id))
  }

  return <>
    <button type="button" aria-label={t('search.open')} title={`${t('search.open')} (Ctrl+K)`} aria-haspopup="dialog"
      onClick={() => setOpen(true)}
      className="inline-flex h-9 items-center gap-2 rounded-full px-2.5 text-[13px] text-[var(--workspace-muted)] transition-colors hover:bg-[var(--workspace-hover)] hover:text-[var(--workspace-ink)]">
      <LuSearch aria-hidden="true" className="h-5 w-5" />
      <kbd aria-hidden="true" className="hidden rounded-md border border-[var(--workspace-line)] px-1.5 text-[11px] xl:inline">Ctrl K</kbd>
    </button>
    {open && <Modal title={t('search.open')} onClose={close}>
      <div className="p-4">
        <input type="search" autoFocus value={text} onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); first() } }}
          placeholder={t(clients && visits ? 'search.placeholder' : visits ? 'search.placeholderVisits' : 'search.placeholderClients')}
          aria-label={t('search.open')}
          className="w-full rounded-xl border border-[var(--workspace-line)] bg-[var(--workspace-fill)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]" />
        <div aria-live="polite" className="mt-2 max-h-[55dvh] overflow-y-auto">
          {text.trim().length > 0 && text.trim().length < MIN_LENGTH && <p className="px-3 py-2 text-sm text-[var(--workspace-muted)]">{t('search.minLength')}</p>}
          {loading && <LoadingSpinner size="sm" />}
          {(clientRows.isError || visitRows.isError) && <p role="alert" className="px-3 py-2 text-sm text-[var(--tint-red-ink)]">{t('search.failed')}</p>}
          {nothing && <p className="px-3 py-2 text-sm text-[var(--workspace-muted)]">{t('search.empty')}</p>}
          {ready && !!clientRows.data?.length && <div role="group" aria-label={t('search.clients')}>
            <p aria-hidden="true" className={heading}>{t('search.clients')}</p>
            {clientRows.data.map((client) => <button key={client.id} type="button" className={row}
              onClick={() => go(() => navigate(`/app/clients/${client.id}`))}>
              <span className="min-w-0 flex-1 truncate font-medium">{client.full_name}</span>
              {client.contact_phone && <span className="shrink-0 text-xs text-[var(--workspace-muted)]">{client.contact_phone}</span>}
            </button>)}
          </div>}
          {ready && !!visitRows.data?.length && <div role="group" aria-label={t('search.visits')}>
            <p aria-hidden="true" className={heading}>{t('search.visits')}</p>
            {visitRows.data.map((visit) => <button key={visit.id} type="button" className={row}
              onClick={() => go(() => onOpenVisit(visit.id))}>
              <span className="min-w-0 flex-1 truncate"><span className="font-medium">{visit.client_name || '—'}</span>
                {visit.service_name ? ` · ${visit.service_name}` : ''}</span>
              <span className="shrink-0 text-xs text-[var(--workspace-muted)]">{when(visit.date_start)}</span>
            </button>)}
          </div>}
          {canCreate && <div role="group" aria-label={t('search.actions')}>
            <p aria-hidden="true" className={heading}>{t('search.actions')}</p>
            <button type="button" className={row} onClick={() => go(onNewVisit)}>
              <LuCalendarPlus aria-hidden="true" className="h-4 w-4 text-[var(--accent)]" />{t('visits.newVisit')}
            </button>
            {canAddClient && <button type="button" className={row} onClick={() => go(() => navigate('/app/clients?new=1'))}>
              <LuUserPlus aria-hidden="true" className="h-4 w-4 text-[var(--accent)]" />{t('search.newClient')}
            </button>}
          </div>}
        </div>
      </div>
    </Modal>}
  </>
}
