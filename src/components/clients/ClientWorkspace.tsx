import { useEffect, useId, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { LuArrowLeft, LuPrinter } from 'react-icons/lu'
import api from '../../api/client'
import { apiErrorStatus, apiErrorMessage } from '../../api/errors'
import { useTranslation } from '../../hooks/useTranslation'
import { useLabels } from '../../i18n/labels'
import { useWorkspaceAccessContext } from '../../hooks/useWorkspaceAccess'
import { useMyBusiness } from '../../hooks/useMyBusiness'
import { formatCurrency, type Currency } from '../../utils/currency'
import { isoToZonedWallTime, showDay, showZonedDateTime } from '../../utils/dates'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import StatusBadge from '../../ui/StatusBadge'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'
import ClientForm from '../ClientForm'
import ClientPersonalReportModal from '../ClientPersonalReportModal'
import ClientNotes from './ClientNotes'
import ClientWork from '../work/ClientWork'
import ClientTags from './ClientTags'
import ClientFields from './ClientFields'
import ClientReferral from './ClientReferral'
import ClientConsent from './ClientConsent'
import ClientVisitorInvite from './ClientVisitorInvite'
import ClientPrivacy from './ClientPrivacy'
import { useAuthStore } from '../../store/authStore'
import ClientAttendance from './ClientAttendance'
import QuestionnaireFiles from './QuestionnaireFiles'
import { VISIT_STATUS_MARK, VISIT_STATUS_TONE } from '../../utils/statusPill'
import type {
  ClientOut,
  ClientOverviewOut,
  ClientOverviewVisit,
  QuestionnaireAnswersOut,
  QuestionnaireAttachmentOut,
} from '../../api/types'

function formatDateTime(iso: string, timeZone?: string) {
  return timeZone ? showZonedDateTime(iso, timeZone) : new Date(iso).toLocaleString()
}

function formatDay(iso: string, timeZone?: string) {
  return timeZone ? showDay(isoToZonedWallTime(iso, timeZone).day) : new Date(iso).toLocaleDateString()
}

// the overview endpoint returns at most this many past visits (RECENT_VISIT_LIMIT in the API)
const RECENT_VISIT_LIMIT = 20

function formatAnswer(value: unknown) {
  if (value === null || value === undefined || value === '') return '—'
  if (Array.isArray(value)) return value.map((item) => String(item)).join(', ')
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

function VisitDetails({ visitId }: { visitId: number }) {
  const { t } = useTranslation()
  const questionnaire = useQuery<QuestionnaireAnswersOut | null>({
    queryKey: ['visit-questionnaire', visitId],
    queryFn: async () => {
      try {
        const { data } = await api.get(`/visits/${visitId}/questionnaire`)
        return data
      } catch (error) {
        if (apiErrorStatus(error) === 404) return null
        throw error
      }
    },
    retry: false,
  })
  const attachments = useQuery<QuestionnaireAttachmentOut[]>({
    queryKey: ['visit-attachments', visitId],
    queryFn: async () => {
      try {
        const { data } = await api.get(`/visits/${visitId}/questionnaire/attachments`)
        return data
      } catch (error) {
        if (apiErrorStatus(error) === 404) return []
        throw error
      }
    },
    retry: false,
  })

  return (
    <div className="mt-3 grid gap-4 border-t border-[var(--workspace-line)] pt-3 md:grid-cols-2">
      <section aria-label={t('clientWorkspace.questionnaire')}>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--workspace-muted)]">
          {t('clientWorkspace.questionnaire')}
        </h4>
        {questionnaire.isLoading ? (
          <LoadingSpinner size="sm" />
        ) : questionnaire.isError ? (
          <p className="text-sm text-[var(--workspace-muted)]">{t('clientWorkspace.dataUnavailable')}</p>
        ) : !questionnaire.data ? (
          <p className="text-sm text-[var(--workspace-muted)]">{t('clientWorkspace.noQuestionnaire')}</p>
        ) : (
          <dl className="space-y-2 text-sm">
            {questionnaire.data.fields.map((field) => (
              <div key={field.key}>
                <dt className="text-[var(--workspace-muted)]">{field.label}</dt>
                <dd className="whitespace-pre-wrap text-[var(--workspace-ink)]">
                  {formatAnswer(questionnaire.data?.answers?.[field.key])}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section aria-label={t('clientWorkspace.attachments')}>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--workspace-muted)]">
          {t('clientWorkspace.attachments')}
        </h4>
        {attachments.isLoading ? (
          <LoadingSpinner size="sm" />
        ) : attachments.isError ? (
          <p className="text-sm text-[var(--workspace-muted)]">{t('clientWorkspace.dataUnavailable')}</p>
        ) : !attachments.data?.length ? (
          <p className="text-sm text-[var(--workspace-muted)]">{t('clientWorkspace.noAttachments')}</p>
        ) : (
          <QuestionnaireFiles files={attachments.data} />
        )}
      </section>
    </div>
  )
}

function VisitRow({
  visit,
  timeZone,
  serviceLabel,
  statusLabel,
  currency,
}: {
  visit: ClientOverviewVisit
  timeZone?: string
  serviceLabel: string
  statusLabel: string
  currency?: string
}) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <li className="py-3" data-visit-id={visit.id}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[var(--workspace-ink)]">
            {visit.service_name || serviceLabel}
          </p>
          <p className="text-xs text-[var(--workspace-muted)]">
            {formatDateTime(visit.date_start, timeZone)}
            {visit.specialist_name ? ` · ${visit.specialist_name}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge data-status={visit.status} tone={VISIT_STATUS_TONE[visit.status] ?? 'neutral'} className="gap-1 px-2">
            {VISIT_STATUS_MARK[visit.status] && <span aria-hidden="true">{VISIT_STATUS_MARK[visit.status]}</span>}
            <span>{statusLabel}</span>
          </StatusBadge>
          {visit.late_cancel && (
            <span className="text-xs text-[var(--workspace-muted)]">{t('visits.lateCancel')}</span>
          )}
          {visit.price !== null && visit.price !== undefined && (
            <span className="text-sm tabular-nums text-[var(--workspace-ink)]">
              {formatCurrency(visit.price, (currency as Currency) || 'EUR')}
            </span>
          )}
          <Button variant="quiet" onClick={() => setOpen((value) => !value)}>
            {open ? t('clientWorkspace.hideDetails') : t('clientWorkspace.details')}
          </Button>
        </div>
      </div>
      {open && <VisitDetails visitId={visit.id} />}
    </li>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-[var(--workspace-bg)] p-3">
      <dt className="text-xs text-[var(--workspace-muted)]">{label}</dt>
      <dd className="text-lg font-semibold tabular-nums text-[var(--workspace-ink)]">{value}</dd>
    </div>
  )
}

export default function ClientWorkspace({ embeddedClientId, onClose }: {
  embeddedClientId?: number
  onClose?: () => void
} = {}) {
  const { t } = useTranslation()
  const { visitStatus } = useLabels()
  // marketing consent is the owner's (the api checks it too)
  const authUser = useAuthStore((state) => state.user)
  const isOwner = authUser?.role === 'business_owner' && !authUser?.employer_id
  const navigate = useNavigate()
  const location = useLocation()
  const params = useParams()
  const clientId = embeddedClientId ?? Number(params.clientId)
  const embedded = embeddedClientId !== undefined
  const ClientHeading = embedded ? 'h3' : 'h1'
  const queryClient = useQueryClient()
  const access = useWorkspaceAccessContext()
  const canEdit = !access || access.crm_mode === 'full'
  const { data: business } = useMyBusiness()
  const timeZone = business?.timezone || undefined
  const [showForm, setShowForm] = useState(false)
  const [showReport, setShowReport] = useState(false)
  const historyId = useId()

  useEffect(() => { if (!canEdit) setShowForm(false) }, [canEdit])
  const back = () => { if (embedded && onClose) onClose(); else navigate(backTo) }

  const state = location.state as { from?: unknown } | null
  const backTo = typeof state?.from === 'string' && state.from.startsWith('/app/clients') ? state.from : '/app/clients'

  const client = useQuery<ClientOut>({
    queryKey: ['client', clientId],
    queryFn: async () => {
      const { data } = await api.get(`/clients/${clientId}`)
      return data
    },
    enabled: Number.isFinite(clientId) && clientId > 0,
  })
  const overview = useQuery<ClientOverviewOut>({
    queryKey: ['client-overview', clientId],
    queryFn: async () => {
      const { data } = await api.get(`/clients/${clientId}/overview`)
      return data
    },
    enabled: Number.isFinite(clientId) && clientId > 0,
  })

  if (!Number.isFinite(clientId) || clientId <= 0) {
    return <QueryError retry={back} />
  }
  if (client.isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }
  if (client.isError || !client.data) {
    const forbidden = apiErrorStatus(client.error) === 403
    return (
      <div role="alert" className="rounded-lg border border-[color-mix(in_srgb,var(--tint-red-ink)_30%,transparent)] bg-[var(--tint-red)] p-6 text-[var(--tint-red-ink)]">
        <p>{forbidden ? t('clientWorkspace.forbidden') : apiErrorMessage(client.error, t('common.loadError'))}</p>
        <Button variant="secondary" className="mt-3" onClick={back}>
          {t('clientWorkspace.back')}
        </Button>
      </div>
    )
  }

  const data = client.data
  const payments = overview.data?.payments ?? null
  const initials = data.full_name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toLocaleUpperCase()

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {embedded ? <Link to={`/app/clients/${clientId}`} state={{ from: `${location.pathname}${location.search}` }} className="text-xs text-[var(--workspace-accent)] hover:underline">
          {t('clientWorkspace.fullPage')}
        </Link> : <Button variant="quiet" onClick={back}>
          <LuArrowLeft className="h-4 w-4" />{t('clientWorkspace.back')}
        </Button>}
        <div className="flex flex-wrap gap-2">
          {canEdit && <Button variant="secondary" onClick={() => setShowForm((value) => !value)}>
            {t('common.edit')}
          </Button>}
          <Button variant="quiet" onClick={() => setShowReport(true)}>
            <LuPrinter className="h-4 w-4" />
            {t('common.print')}
          </Button>
        </div>
      </div>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--workspace-accent-soft)] text-base font-semibold text-[var(--workspace-accent)]"
          >
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <ClientHeading title={data.full_name} className="break-words text-xl font-semibold text-[var(--workspace-ink)]">{data.full_name}</ClientHeading>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--workspace-muted)]">
              {data.contact_phone && <span>{data.contact_phone}</span>}
              {data.contact_email && <span className="break-all">{data.contact_email}</span>}
              {/* the other numbers and emails, after the primary pair */}
              {(data.contacts ?? []).filter((c) => !c.is_primary).map((c) => (
                <span key={c.id} className={c.kind === 'email' ? 'break-all' : undefined}>
                  {c.value}
                  {c.label ? ` (${c.label})` : ''}
                </span>
              ))}
              {data.birth_date && <span>{showDay(data.birth_date)}</span>}
            </p>
          </div>
        </div>
      </Card>

      {showForm && canEdit && (
        <Card className="p-5 sm:p-6">
          <ClientForm
            clientId={clientId}
            onSuccess={() => {
              setShowForm(false)
              for (const key of [['client', clientId], ['client-overview', clientId], ['clients'], ['clients-statistics'], ['visits']]) {
                void queryClient.invalidateQueries({ queryKey: key })
              }
            }}
            onCancel={() => setShowForm(false)}
          />
        </Card>
      )}

      {overview.isError ? (
        <QueryError retry={overview.refetch} />
      ) : overview.isLoading || !overview.data ? (
        <div className="flex h-48 items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className={embedded ? 'space-y-4' : 'grid gap-6 lg:grid-cols-3'}>
          <div className={embedded ? 'space-y-4' : 'space-y-6 lg:col-span-2'}>
            <Card className="p-5">
              <h2 className="mb-3 text-base font-semibold text-[var(--workspace-ink)]">
                {t('clientWorkspace.nextVisit')}
              </h2>
              {!overview.data.next_visit ? (
                <p className="text-sm text-[var(--workspace-muted)]">{t('clientWorkspace.noUpcoming')}</p>
              ) : (
                <div>
                  <p className="text-sm font-medium text-[var(--workspace-ink)]">
                    {overview.data.next_visit.service_name || '—'}
                  </p>
                  <p className="text-sm text-[var(--workspace-muted)]">
                    {formatDateTime(overview.data.next_visit.date_start, timeZone)}
                    {overview.data.next_visit.specialist_name
                      ? ` · ${overview.data.next_visit.specialist_name}`
                      : ''}
                  </p>
                  {overview.data.upcoming_visits.length > 1 && (
                    <ul className="mt-3 space-y-1 border-t border-[var(--workspace-line)] pt-2 text-sm">
                      {overview.data.upcoming_visits.slice(1).map((visit) => (
                        <li key={visit.id} className="flex justify-between gap-3 text-[var(--workspace-muted)]">
                          <span className="truncate">{visit.service_name || '—'}</span>
                          <span className="shrink-0">{formatDateTime(visit.date_start, timeZone)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </Card>

            <Card className="p-5">
              <section aria-labelledby={historyId}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">
                <h2 id={historyId} className="text-base font-semibold text-[var(--workspace-ink)]">
                  {t('clientWorkspace.history')}
                </h2>
                {overview.data.recent_visits.length >= RECENT_VISIT_LIMIT && (
                  <p className="text-xs text-[var(--workspace-muted)]">
                    {t('clientWorkspace.historyLimited').replace('{count}', String(overview.data.recent_visits.length))}
                  </p>
                )}
              </div>
              {overview.data.recent_visits.length === 0 ? (
                <p className="py-3 text-sm text-[var(--workspace-muted)]">{t('clientWorkspace.noVisits')}</p>
              ) : (
                <ul className="divide-y divide-[var(--workspace-line)]">
                  {overview.data.recent_visits.map((visit) => (
                    <VisitRow
                      key={visit.id}
                      visit={visit}
                      timeZone={timeZone}
                      serviceLabel="—"
                      statusLabel={visitStatus(visit.status)}
                      currency={payments?.currency}
                    />
                  ))}
                </ul>
              )}
              </section>
            </Card>

            <Card className="p-5">
              <h2 className="mb-3 text-base font-semibold text-[var(--workspace-ink)]">
                {t('clientWorkspace.notes')}
              </h2>
              <ClientNotes clientId={clientId} />
            </Card>

            <Card className="p-5">
              <h2 className="mb-3 text-base font-semibold text-[var(--workspace-ink)]">{t('visitWork.title')}</h2>
              <ClientWork clientId={clientId} />
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-5">
              <dl className="grid grid-cols-2 gap-3">
                <Stat label={t('clientWorkspace.totalVisits')} value={overview.data.stats.total_visits} />
                <Stat label={t('clientWorkspace.completedVisits')} value={overview.data.stats.completed_visits} />
                <Stat label={t('clientWorkspace.cancelledVisits')} value={overview.data.stats.cancelled_visits} />
                <Stat label={t('clientWorkspace.noShows')} value={overview.data.stats.no_show_visits ?? 0} />
                <Stat label={t('clientWorkspace.lastVisit')}
                  value={overview.data.stats.last_visit_at ? formatDay(overview.data.stats.last_visit_at, timeZone) : '—'} />
                {payments && (
                  <Stat
                    label={t('clientWorkspace.paidTotal')}
                    value={formatCurrency(payments.total_paid, payments.currency as Currency)}
                  />
                )}
              </dl>
            </Card>

            {overview.data.attendance && (
              <Card className="p-5">
                <ClientAttendance clientId={clientId} attendance={overview.data.attendance} canEdit={canEdit} />
              </Card>
            )}

            <Card className="p-5">
              <h2 className="mb-3 text-base font-semibold text-[var(--workspace-ink)]">
                {t('clientWorkspace.tags')}
              </h2>
              <ClientTags clientId={clientId} />
            </Card>

            <ClientFieldsPanel clientId={clientId} />

            <Card className="p-5 empty:hidden">
              <ClientReferral clientId={clientId} />
            </Card>

            {canEdit && (
              <Card className="p-5">
                <ClientVisitorInvite clientId={clientId} email={data.contact_email} />
              </Card>
            )}

            {isOwner && (
              <Card className="p-5">
                <ClientConsent clientId={clientId} />
              </Card>
            )}

            <Card className="p-5 empty:hidden">
              <ClientPrivacy clientId={clientId} clientName={data.full_name} onErased={() => {
                void queryClient.invalidateQueries({ queryKey: ['clients'] })
                back()
              }} />
            </Card>
          </div>
        </div>
      )}

      {showReport && (
        <ClientPersonalReportModal
          isOpen={showReport}
          onClose={() => setShowReport(false)}
          clientId={clientId}
        />
      )}
    </div>
  )
}

// the card only shows up when the salon has fields for it
function ClientFieldsPanel({ clientId }: { clientId: number }) {
  return (
    <Card className="p-5 empty:hidden">
      <ClientFields clientId={clientId} />
    </Card>
  )
}
