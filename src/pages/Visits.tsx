import QueryError from '../components/QueryError'
import { useState, useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import VisitForm from '../components/VisitForm'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import Card from '../ui/Card'
import SidePanel from '../ui/SidePanel'
import StatusBadge from '../ui/StatusBadge'
import { LuPencil } from 'react-icons/lu'
import { useWorkspaceAccessContext } from '../hooks/useWorkspaceAccess'
import LoadingSpinner from '../components/LoadingSpinner'
import TableSortHeader from '../components/TableSortHeader'
import TablePagination from '../components/TablePagination'
import ExportButton from '../components/ExportButton'
import { useTranslation } from '../hooks/useTranslation'
import { useLabels } from '../i18n/labels'
import { useLocaleStore } from '../store/localeStore'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import { formatCurrency } from '../utils/currency'
import { SortConfig } from '../utils/table'
import type { VisitOut, Schema } from '../api/types'
import { today, zonedWallTimeToIso } from '../utils/dates'
import { addCalendarDays } from '../components/calendar/timeline'
import { useMyBusiness } from '../hooks/useMyBusiness'
import { allPages } from '../api/allPages'
import { useAuthStore } from '../store/authStore'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { visitStatusTone, visitStatusMark } from '../utils/statusPill'

type Visit = VisitOut

// filter choices in the status list that are not visit statuses
const PSEUDO_STATUS: Partial<Record<string, { unpaid?: true; confirmed?: boolean }>> = {
  unpaid: { unpaid: true },
  unconfirmed: { confirmed: false },
  confirmed: { confirmed: true },
}

export default function Visits() {
  const { t } = useTranslation()
  const locale = useLocaleStore((state) => state.locale)
  const currency = useBusinessCurrency()
  const access = useWorkspaceAccessContext()
  const canEdit = access === undefined || access?.crm_mode === 'full'
  
  // dates and times in the salon's zone, as the calendar and public booking show them (R3)
  const { data: business } = useMyBusiness()
  const timeZone = business?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone
  const showDate = (iso: string) => new Intl.DateTimeFormat(locale, { timeZone, dateStyle: 'medium' }).format(new Date(iso))
  const showTime = (iso: string) => new Intl.DateTimeFormat(locale, { timeZone, timeStyle: 'short' }).format(new Date(iso))
  // the API's date_to is inclusive: the salon day ends a millisecond before the next one starts
  const dayFrom = (day: string) => zonedWallTimeToIso(day, '00:00', timeZone)
  const dayTo = (day: string) => new Date(Date.parse(zonedWallTimeToIso(addCalendarDays(day, 1), '00:00', timeZone)) - 1).toISOString()
  
  const { visitStatus: getStatusTranslation } = useLabels()
  const paymentLabel = (method: string | null | undefined) => {
    if (!method) return '-'
    const label: Record<string, string> = {
      card: t('finance.payment_card'), cash: t('finance.payment_cash'),
      transfer: t('finance.payment_transfer'), other: t('visits.paymentOther'),
    }
    return label[method] ?? method
  }

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | undefined>()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [dateFrom, setDateFrom] = useState<string>('')
  const [dateTo, setDateTo] = useState<string>('')
  const [sortConfig, setSortConfig] = useState<SortConfig<Visit>>({ key: null, direction: null })
  const [currentPage, setCurrentPage] = useState(1)
  const [perPage, setPerPage] = useState(20)
  const queryClient = useQueryClient()

  const identity = useAuthStore(state => state.sessionRevision)
  const user = useAuthStore(state => state.user)
  // the unpaid filter shows money owed - the owner's view, as the finance page
  const seesMoney = user?.role === 'business_owner' || user?.role === 'admin'
  const pseudoStatus = statusFilter ? PSEUDO_STATUS[statusFilter] : undefined
  const filters = {
    q: searchQuery || undefined,
    // "unpaid" is not a status: completed visits that are not fully paid (R2);
    // "unconfirmed" / "confirmed" are planned visits with or without the client's own yes - whom to call (W40)
    status: statusFilter && !pseudoStatus ? statusFilter : undefined,
    ...pseudoStatus,
    date_from: dateFrom ? dayFrom(dateFrom) : undefined,
    date_to: dateTo ? dayTo(dateTo) : undefined,
    sort_by: sortConfig.key ?? 'id',
    sort_order: sortConfig.direction ?? 'asc',
  }
  type VisitPage = Schema<'PaginatedResponse_VisitOut_'>
  const { data: result, isLoading, isError, refetch } = useQuery<VisitPage>({
    queryKey: ['visits', 'directory', identity, user?.id, user?.business_id, user?.employer_id,
      currentPage, perPage, filters],
    queryFn: async ({ signal }) => (await api.get<VisitPage>('/visits/', {
      params: { ...filters, page: currentPage, per_page: perPage }, signal,
    })).data,
  })
  const paginatedData = result?.items ?? []
  const totalItems = result?.total ?? 0
  const totalPages = result?.pages ?? 0
  const loadExport = () => allPages<Visit>(async page => (await api.get<VisitPage>('/visits/', {
    params: { ...filters, page, per_page: 100 },
  })).data)

  useEffect(() => {
    if (result && currentPage > Math.max(1, result.pages)) setCurrentPage(Math.max(1, result.pages))
  }, [result, currentPage])

  const handleSort = (key: keyof Visit) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        if (prev.direction === 'asc') {
          return { key, direction: 'desc' }
        } else if (prev.direction === 'desc') {
          return { key: null, direction: null }
        }
      }
      return { key, direction: 'asc' }
    })
    setCurrentPage(1)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(undefined)
  }

  useEffect(() => {
    if (!canEdit) {
      setShowForm(false)
      setEditingId(undefined)
    }
  }, [canEdit])

  const handleSuccess = () => {
    closeForm()
    queryClient.invalidateQueries({ queryKey: ['visits'] })
    queryClient.invalidateQueries({ queryKey: ['visits-statistics'] })
    queryClient.invalidateQueries({ queryKey: ['clients-statistics'] })
  }

  const handleEdit = (id: number) => {
    setEditingId(id)
    setShowForm(true)
  }

  const statusMark = (status: string | null | undefined) => {
    const mark = visitStatusMark(status)
    return mark ? <span aria-hidden="true">{mark}</span> : null
  }
  const hasFilters = Boolean(searchQuery || statusFilter || dateFrom || dateTo)
  // on a phone service and status fold into the client and date cells, so nothing scrolls sideways
  const phone = useMediaQuery('(max-width: 639px)')
  const columnCount = (phone ? 3 : 5) + (canEdit ? 1 : 0)

  return (
    <div className="min-w-0 text-[var(--workspace-ink)]">
      <div className="page-toolbar">
        <h1 className="page-title">{t('visits.title')}</h1>
        <div className="page-actions">
          {!isError && !isLoading && totalItems > 0 && (
            <ExportButton
              data={paginatedData}
              totalItems={totalItems}
              loadData={loadExport}
              columns={[
                // a spreadsheet has no salon zone: start and end carry the date and the time in it (W41)
                { key: 'date_start', label: t('visits.startDateTime'), format: (val) => `${showDate(val)} ${showTime(val)}` },
                { key: 'date_end', label: t('visits.endDateTime'), format: (val) => val ? `${showDate(val)} ${showTime(val)}` : '-' },
                { key: 'specialist_name', label: t('visits.specialist'), format: (val, row) => val || (row ? `#${row.specialist_id}` : '-') },
                { key: 'service_name', label: t('visits.service') },
                { key: 'client_name', label: t('visits.client') },
                { key: 'status', label: t('visits.status'), format: (val) => getStatusTranslation(val) },
                { key: 'price', label: t('visits.price'), format: (val) => val == null ? '-' : formatCurrency(val, currency) },
                // hidden by the API, as the price, for those who don't see money
                { key: 'payment_method', label: t('finance.payment_method'), format: (val) => paymentLabel(val) },
                { key: 'tip_amount', label: t('visits.tip'), format: (val) => val == null ? '' : formatCurrency(Number(val), currency) },
                { key: 'note', label: t('visits.notes'), format: (val) => val || '' },
              ]}
              filename={`visits-${today()}`}
              title={t('export.visitsReport')}
              reportTypes={[t('export.visitsReport')]}
              dataType={hasFilters ? 'filtered' : 'all'}
            />
          )}
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="space-y-3 border-b border-[var(--workspace-line)] p-4 sm:p-5">
          <Input
            id="visit-directory-search"
            type="search"
            value={searchQuery}
            aria-label={t('visits.searchPlaceholder')}
            placeholder={t('visits.searchPlaceholder')}
            onChange={event => { setSearchQuery(event.target.value); setCurrentPage(1) }}
            className="sm:max-w-md"
          />
          <div className="grid grid-cols-2 items-end gap-3 lg:grid-cols-[minmax(10rem,1fr)_minmax(10rem,1fr)_minmax(10rem,1fr)_auto]">
            <div className="col-span-2 sm:col-span-1">
              <span className="mb-1 block text-xs font-medium text-[var(--workspace-muted)]">{t('visits.status')}</span>
              <Select aria-label={t('visits.status')} value={statusFilter || ''}
                onChange={event => { setStatusFilter(event.target.value || null); setCurrentPage(1) }}>
                <option value="">{t('visits.allStatuses')}</option>
                <option value="planned">{t('visits.planned')}</option>
                <option value="unconfirmed">{t('visits.unconfirmed')}</option>
                <option value="confirmed">{t('visits.confirmedByClient')}</option>
                <option value="in_progress">{t('visits.inProgress')}</option>
                <option value="completed">{t('visits.completed')}</option>
                <option value="cancelled">{t('visits.cancelled')}</option>
                <option value="no_show">{t('visits.noShow')}</option>
                {seesMoney && <option value="unpaid">{t('visits.unpaid')}</option>}
              </Select>
            </div>
            <div className="min-w-0">
              <label htmlFor="visits-from" className="mb-1 block text-xs font-medium text-[var(--workspace-muted)]">{t('visits.fromDate')}</label>
              <Input type="date" id="visits-from" value={dateFrom}
                onChange={event => { setDateFrom(event.target.value); setCurrentPage(1) }} />
            </div>
            <div className="min-w-0">
              <label htmlFor="visits-to" className="mb-1 block text-xs font-medium text-[var(--workspace-muted)]">{t('visits.toDate')}</label>
              <Input type="date" id="visits-to" value={dateTo}
                onChange={event => { setDateTo(event.target.value); setCurrentPage(1) }} />
            </div>
            {hasFilters && (
              <Button variant="quiet" className="col-span-2 justify-self-start sm:col-span-1"
                onClick={() => { setSearchQuery(''); setStatusFilter(null); setDateFrom(''); setDateTo(''); setCurrentPage(1) }}>
                {t('visits.clearFilters')}
              </Button>
            )}
          </div>
        </div>

        <div className="relative overflow-x-auto" role="region" aria-label={t('visits.title')} tabIndex={0}>
          <table role="table" className={`w-full table-fixed text-sm ${phone ? '' : 'min-w-[760px]'}`}>
            <caption className="sr-only">{t('visits.title')}</caption>
            <thead role="rowgroup" className="border-b border-[var(--workspace-line)] bg-[var(--workspace-bg)]">
              <tr role="row">
                <TableSortHeader columnKey="date_start" label={t('visits.date')} currentSort={sortConfig} onSort={handleSort} className={phone ? 'w-[31%] px-3' : 'w-[19%] px-4'} />
                <TableSortHeader columnKey="client_name" label={t('visits.client')} currentSort={sortConfig} onSort={handleSort} className={phone ? 'w-[33%] px-3' : 'w-[22%] px-4'} />
                {!phone && <TableSortHeader columnKey="service_name" label={t('visits.service')} currentSort={sortConfig} onSort={handleSort} className="w-[22%] px-4" />}
                {!phone && <th scope="col" className="w-[16%] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-[var(--workspace-muted)]">{t('visits.status')}</th>}
                <TableSortHeader columnKey="price" label={t('services.price')} currentSort={sortConfig} onSort={handleSort} className={phone ? 'w-[24%] px-2' : 'w-[13%] px-4'} />
                {canEdit && <th scope="col" className={phone ? 'w-[12%] px-1 py-3' : 'w-[8%] px-2 py-3'}><span className="sr-only">{t('common.actions')}</span></th>}
              </tr>
            </thead>
            <tbody role="rowgroup" className="divide-y divide-[var(--workspace-line)]">
              {isError ? (
                <tr><td colSpan={columnCount}><QueryError retry={refetch} /></td></tr>
              ) : isLoading ? (
                <tr><td colSpan={columnCount} className="py-8"><LoadingSpinner /></td></tr>
              ) : paginatedData.length === 0 ? (
                <tr role="row">
                  <td role="cell" colSpan={columnCount} className="px-4 py-10 text-center text-[var(--workspace-muted)]">
                    {hasFilters ? t('visits.noVisitsMatch') : t('visits.noVisitsFound')}
                  </td>
                </tr>
              ) : paginatedData.map(visit => (
                <tr role="row" key={visit.id} className="hover:bg-[var(--workspace-bg)]">
                  <td role="cell" className={`${phone ? 'px-3' : 'px-4'} py-3 align-top`}>
                    <time dateTime={visit.date_start} className="flex flex-col gap-0.5">
                      <span>{showDate(visit.date_start)}</span>
                      <span className="text-xs tabular-nums text-[var(--workspace-muted)]">{showTime(visit.date_start)}</span>
                    </time>
                    {phone && <StatusBadge tone={visitStatusTone(visit.status)} className="mt-1.5 gap-1 text-[11px]">{statusMark(visit.status)}{getStatusTranslation(visit.status)}</StatusBadge>}
                  </td>
                  <td role="cell" className={`break-words ${phone ? 'px-3' : 'px-4'} py-3 align-top font-medium [overflow-wrap:anywhere]`}>
                    {visit.client_name || '-'}
                    {phone && <span className="mt-0.5 block font-normal text-[var(--workspace-muted)]">{visit.service_name || '-'}</span>}
                  </td>
                  {!phone && <td role="cell" className="break-words px-4 py-3 align-top text-[var(--workspace-muted)] [overflow-wrap:anywhere]">{visit.service_name || '-'}</td>}
                  {!phone && (
                    <td role="cell" className="px-4 py-3 align-top">
                      <StatusBadge tone={visitStatusTone(visit.status)} className="gap-1 text-[11px]">{statusMark(visit.status)}{getStatusTranslation(visit.status)}</StatusBadge>
                    </td>
                  )}
                  <td role="cell" className={`${phone ? 'whitespace-nowrap px-2' : 'break-words px-4 [overflow-wrap:anywhere]'} py-3 align-top tabular-nums`}>
                    {visit.price == null ? '-' : formatCurrency(visit.price, currency)}
                  </td>
                  {canEdit && (
                    <td role="cell" className={`${phone ? 'px-1' : 'px-2'} py-2 align-top text-center`}>
                      <Button variant="quiet" className="!px-2" onClick={() => handleEdit(visit.id)} title={t('common.edit')}>
                        <LuPencil aria-hidden="true" /><span className="sr-only">{t('common.edit')}</span>
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!isError && totalPages > 1 && (
          <TablePagination currentPage={currentPage} totalPages={totalPages} totalItems={totalItems}
            perPage={perPage} onPageChange={setCurrentPage} onPerPageChange={setPerPage} />
        )}
      </Card>

      {canEdit && showForm && (
        <SidePanel fallbackFocusId="visit-directory-search" title={t('visits.editVisit')} onClose={closeForm}>
          <VisitForm key={editingId ?? 'new'} visitId={editingId} onSuccess={handleSuccess} onCancel={closeForm} />
        </SidePanel>
      )}
    </div>
  )
}
