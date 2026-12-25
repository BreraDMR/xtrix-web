import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import StatusBadge from '../ui/StatusBadge'
import Card from '../ui/Card'
import QueryError from '../components/QueryError'
import ContextHint from '../components/onboarding/ContextHint'
import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import ClientForm from '../components/ClientForm'
import LoadingSpinner from '../components/LoadingSpinner'
import TableSortHeader from '../components/TableSortHeader'
import TablePagination from '../components/TablePagination'
import ExportModal from '../components/ExportModal'
import ActionMenu, { type ActionMenuItem } from '../ui/ActionMenu'
import ClientWorkspace from '../components/clients/ClientWorkspace'
import SidePanel from '../ui/SidePanel'
import { useWorkspaceAccessContext } from '../hooks/useWorkspaceAccess'
import ImportClientsModal from '../components/ImportClientsModal'
import { LuChevronRight, LuDownload, LuTags, LuUpload, LuUserPlus, LuUsers, LuWallet } from 'react-icons/lu'
import StatTile from '../ui/StatTile'
import Avatar from '../ui/Avatar'
import { useTranslation } from '../hooks/useTranslation'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import { CURRENCY_SYMBOLS, formatCurrency, type Currency } from '../utils/currency'
import { SortConfig } from '../utils/table'
import type { ClientListItemOut, ClientListLoyalty, ClientPage, Schema } from '../api/types'
import { showDay, today } from '../utils/dates'
import { useLocaleStore } from '../store/localeStore'
import { INTL_LOCALE } from '../components/booking/intl'
import { allPages } from '../api/allPages'
import { canImportData } from '../utils/importAccess'
import { useAuthStore } from '../store/authStore'
import { useClientEditing } from '../hooks/useClientEditing'
import { useMyPermissions } from '../hooks/useMyPermissions'
import ClientFieldFilter from '../components/clients/ClientFieldFilter'
import ClientTagBulk from '../components/clients/ClientTagBulk'
import ClientTaskBulk from '../components/clients/ClientTaskBulk'
import ClientDuplicates from '../components/clients/ClientDuplicates'
import ClientTagsCard from '../components/business/ClientTagsCard'
import ClientTagFilter from '../components/clients/ClientTagFilter'
import { ClientSegmentPicker, SavedSegments } from '../components/clients/ClientSegments'
import type { SegmentFilters } from '../components/clients/segmentQueries'
import { useFeatureOn } from '../hooks/useFeatures'

type Client = ClientListItemOut

// the columns the directory can sort by; anything else in the URL falls back to the default order
const SORT_KEYS = ['full_name', 'contact_phone', 'contact_email', 'last_visit_at', 'visits_count'] as const
type SortKey = typeof SORT_KEYS[number]

function sortFromUrl(params: URLSearchParams): SortConfig<Client> {
  const key = params.get('sort')
  const order = params.get('order')
  if (!SORT_KEYS.includes(key as SortKey) || (order !== 'asc' && order !== 'desc')) return { key: null, direction: null }
  return { key: key as SortKey, direction: order }
}

function clientFromUrl(params: URLSearchParams): number | null {
  const id = Number(params.get('client'))
  return Number.isInteger(id) && id > 0 ? id : null
}

// headline numbers above the directory; hidden when the person may not see them
function ClientStats() {
  const { t } = useTranslation()
  const currency = useBusinessCurrency()
  const stats = useQuery({
    queryKey: ['clients-statistics'],
    queryFn: async () => (await api.get<Schema<'ClientStatisticsResponse'>>('/analytics/clients/statistics')).data,
    retry: false,
  })
  if (!stats.data) return null
  return <dl className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
    <StatTile icon={LuUsers} label={t('dashboard.totalClients')} value={stats.data.total_clients ?? '—'} tone="positive" />
    <StatTile icon={LuUserPlus} label={t('dashboard.newClients')} value={stats.data.new_clients ?? '—'} />
    <StatTile icon={LuWallet} className="col-span-2 sm:col-span-1" label={t('dashboard.averageSpending')} value={stats.data.average_spending == null ? '—' : formatCurrency(stats.data.average_spending, currency)} />
  </dl>
}

function ClientLoyaltyBalance({ loyalty }: { loyalty: ClientListLoyalty | null | undefined }) {
  const { t } = useTranslation()
  // wallets of unknown currency are old history waiting for review; the client card shows them
  const wallets = (loyalty?.cashback_balances ?? []).filter(wallet => wallet.currency && Number(wallet.amount) > 0)
  if (!loyalty || (loyalty.points <= 0 && wallets.length === 0 && !loyalty.level_name)) {
    return <span className="text-[var(--workspace-muted)]">—</span>
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
      {loyalty.points > 0 && (
        <span className="text-sm font-medium tabular-nums text-[var(--workspace-accent)]">
          {loyalty.points.toFixed(0)} {t('loyalty.points')}
        </span>
      )}
      {wallets.map(wallet => (
        <span key={wallet.currency} className="text-sm font-medium tabular-nums text-[var(--tint-green-ink)]">
          {Number(wallet.amount).toFixed(2)} {CURRENCY_SYMBOLS[wallet.currency as Currency] ?? wallet.currency} {t('loyalty.cashback')}
        </span>
      ))}
      {loyalty.level_name && (
        <span className="rounded-full bg-[var(--workspace-accent-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--workspace-accent)]">
          {loyalty.level_name}
        </span>
      )}
    </div>
  )
}

export default function Clients() {
  const segmentsOn = useFeatureOn('client_segments')
  const fieldsOn = useFeatureOn('client_fields')
  const { t } = useTranslation()
  const access = useWorkspaceAccessContext()
  const user = useAuthStore(state => state.user)
  // W63: a staff role (not the old checkboxes) with "clients: edit" merges duplicates too
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user?.employer_id)
  const myPermissions = useMyPermissions(user?.id, isStaff).data
  const keepsClients = isStaff && !!myPermissions?.role && myPermissions.sections.clients === 'edit'
  // XT-1161: staff add and change clients only when their role (or the old checkbox) says "clients: edit",
  // as on the client card - the api refused the rest only after the whole form was filled in
  const canEdit = useClientEditing()
  const [searchParams, setSearchParams] = useSearchParams()
  const perPageOptions = [10, 20, 50, 100]

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | undefined>()
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') ?? '')
  const [genderFilter, setGenderFilter] = useState<string | null>(() => searchParams.get('gender'))
  const [attendanceFilter, setAttendanceFilter] = useState<string | null>(() => searchParams.get('attendance'))
  // the salon's own field (D1.3): which one, and the value it should have ("" = filled in at all)
  const [fieldFilter, setFieldFilter] = useState<number | null>(() => {
    const id = Number(searchParams.get('field'))
    return Number.isInteger(id) && id > 0 ? id : null
  })
  const [fieldValue, setFieldValue] = useState(() => searchParams.get('field_value') ?? '')
  const [tagFilter, setTagFilter] = useState(() => searchParams.get('tag') ?? '')
  const [segmentFilter, setSegmentFilter] = useState(() => searchParams.get('segment') ?? '')
  // clients ticked for a bulk tag change (D2); only those still on the page count
  const [selected, setSelected] = useState<number[]>([])
  // completed visits in this salon (W42); the day as the person's browser sees it
  const locale = useLocaleStore((state) => state.locale)
  const visitDay = new Intl.DateTimeFormat(INTL_LOCALE[locale], { dateStyle: 'medium' })
  const [sortConfig, setSortConfig] = useState<SortConfig<Client>>(() => sortFromUrl(searchParams))
  const [currentPage, setCurrentPage] = useState(() => {
    const page = Number(searchParams.get('page'))
    return Number.isInteger(page) && page > 0 ? page : 1
  })
  const [perPage, setPerPage] = useState(() => {
    const value = Number(searchParams.get('per_page'))
    return perPageOptions.includes(value) ? value : 20
  })
  const [selectedId, setSelectedId] = useState<number | null>(() => clientFromUrl(searchParams))
  const [showImportModal, setShowImportModal] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showDuplicates, setShowDuplicates] = useState(false)
  const [showTags, setShowTags] = useState(false)
  const queryClient = useQueryClient()

  useEffect(() => {
    const next = new URLSearchParams()
    if (searchQuery) next.set('q', searchQuery)
    if (genderFilter) next.set('gender', genderFilter)
    if (attendanceFilter) next.set('attendance', attendanceFilter)
    if (fieldFilter) next.set('field', String(fieldFilter))
    if (fieldFilter && fieldValue) next.set('field_value', fieldValue)
    if (tagFilter) next.set('tag', tagFilter)
    if (segmentFilter) next.set('segment', segmentFilter)
    if (currentPage > 1) next.set('page', String(currentPage))
    if (perPage !== 20) next.set('per_page', String(perPage))
    if (sortConfig.key && sortConfig.direction) {
      next.set('sort', String(sortConfig.key))
      next.set('order', sortConfig.direction)
    }
    // the open record lives in the URL too, so the full page's "back" lands on the same list with it open
    if (selectedId !== null) next.set('client', String(selectedId))
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true })
    }
  }, [searchQuery, genderFilter, attendanceFilter, fieldFilter, fieldValue, tagFilter, segmentFilter, currentPage, perPage, sortConfig, selectedId,
    searchParams, setSearchParams])

  const openWorkspace = (id: number) => setSelectedId(id)
  useEffect(() => {
    if (!canEdit) { setShowForm(false); setShowImportModal(false) }
  }, [canEdit])
  // XT-1207: "New client" from the header search lands here as ?new=1 and opens the form once rights are known
  const [wantsNew, setWantsNew] = useState(() => searchParams.get('new') === '1')
  useEffect(() => { if (searchParams.get('new') === '1') setWantsNew(true) }, [searchParams])
  useEffect(() => {
    if (wantsNew && canEdit) { setShowForm(true); setWantsNew(false) }
  }, [wantsNew, canEdit])
  const canExport = access === undefined || !!access?.can_export

  const identity = useAuthStore(state => state.sessionRevision)
  const filters = {
    q: searchQuery || undefined,
    gender: genderFilter || undefined,
    attendance: attendanceFilter || undefined,
    field_id: fieldFilter ?? undefined,
    field_value: (fieldFilter && fieldValue) || undefined,
    tag: tagFilter || undefined,
    segment: (segmentFilter || undefined) as SegmentFilters['segment'],
    sort_by: sortConfig.key ?? 'id',
    sort_order: sortConfig.direction ?? 'asc',
  }
  const { data: result, isLoading, isError, refetch } = useQuery<ClientPage>({
    queryKey: ['clients', 'directory', identity, user?.id, user?.business_id, user?.employer_id,
      currentPage, perPage, filters],
    queryFn: async ({ signal }) => (await api.get<ClientPage>('/clients/', {
      params: { ...filters, page: currentPage, per_page: perPage }, signal,
    })).data,
  })
  const clients = result?.items ?? []
  // what "Save as segment" stores: the list's own filters, without sorting and paging
  const savedFilters: SegmentFilters = Object.fromEntries(Object.entries({
    q: filters.q, gender: filters.gender, attendance: filters.attendance, field_id: filters.field_id,
    field_value: filters.field_value, tag: filters.tag, segment: filters.segment,
  }).filter(([, value]) => value !== undefined)) as SegmentFilters
  const applySegment = (saved: SegmentFilters) => {
    setSearchQuery(saved.q ?? '')
    setGenderFilter(saved.gender ?? null)
    setAttendanceFilter(saved.attendance ?? null)
    setFieldFilter(saved.field_id ?? null)
    setFieldValue(saved.field_value ?? '')
    setTagFilter(saved.tag ?? '')
    setSegmentFilter(saved.segment ?? '')
    setCurrentPage(1)
  }
  const selectedOnPage = selected.filter((id) => clients.some((client) => client.id === id))
  const allSelected = clients.length > 0 && selectedOnPage.length === clients.length
  const toggle = (id: number) => setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  const paginatedData = clients
  const totalItems = result?.total ?? 0
  const totalPages = result?.pages ?? 0
  const loadExport = () => allPages<Client>(async page => (await api.get<ClientPage>('/clients/', {
    params: { ...filters, page, per_page: 100 },
  })).data)

  useEffect(() => {
    if (result && currentPage > Math.max(1, result.pages)) setCurrentPage(Math.max(1, result.pages))
  }, [result, currentPage])

  const handleSort = (key: keyof Client) => {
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

  const handleSuccess = () => {
    setShowForm(false)
    setEditingId(undefined)
    queryClient.invalidateQueries({ queryKey: ['clients'] })
    queryClient.invalidateQueries({ queryKey: ['clients-statistics'] })
  }

  const mergesDuplicates = (user?.role === 'business_owner' && !user?.employer_id) || keepsClients
  const moreActions: ActionMenuItem[] = [
    ...(canEdit ? [{ key: 'import', label: t('import.title'), icon: LuUpload, onSelect: () => setShowImportModal(true) }] : []),
    ...(canExport && totalItems > 0 ? [{ key: 'export', label: t('common.export'), icon: LuDownload, onSelect: () => setShowExport(true) }] : []),
    // merging rewrites the salon's records: the owner's call or a role's (the api checks it too)
    ...(canEdit && mergesDuplicates
      ? [{ key: 'duplicates', label: t('clientDuplicates.title'), icon: LuUsers, onSelect: () => setShowDuplicates(true) }] : []),
    // W64: the owner keeps the salon tags on the business page; staff whose role edits clients - here
    ...(canEdit && keepsClients
      ? [{ key: 'tags', label: t('clientTags.title'), icon: LuTags, onSelect: () => setShowTags(true) }] : []),
  ]

  const handleEdit = (id: number) => {
    setEditingId(id)
    setShowForm(true)
  }


  return (
    <div>
      <div className="page-toolbar">
        <div className="flex items-center gap-3">
          <h1 className="page-title">{t('clients.title')}</h1>
          <span className="rounded-full bg-[var(--workspace-accent-soft)] px-3 py-1 text-sm font-medium tabular-nums text-[var(--workspace-accent)]">{totalItems}</span>
        </div>
        {!showForm && (canEdit || moreActions.length > 0) && (
          <div className="page-actions">
            <ActionMenu label={t('common.moreActions')} items={moreActions} />
            {canEdit && <Button
              onClick={() => {
                setEditingId(undefined)
                setShowForm(true)
              }}
              variant="primary"
            >
              {t('clients.addClient')}
            </Button>}
          </div>
        )}
      </div>

      {!showForm && <ClientStats />}

      {!showForm && canEdit && !isLoading && !isError && totalItems === 0 && !searchQuery && !genderFilter && !attendanceFilter && !fieldFilter && (
        <ContextHint
          hint="clients"
          onAction={() => {
            setEditingId(undefined)
            setShowForm(true)
          }}
        />
      )}


      {showDuplicates && <SidePanel title={t('clientDuplicates.title')} onClose={() => setShowDuplicates(false)} fallbackFocusId="client-directory-search">
        <ClientDuplicates />
      </SidePanel>}

      {showTags && <SidePanel title={t('clientTags.title')} onClose={() => setShowTags(false)} fallbackFocusId="client-directory-search">
        <ClientTagsCard inPanel />
      </SidePanel>}

      {selectedId !== null && <SidePanel title={t('clientWorkspace.record')} onClose={() => setSelectedId(null)} fallbackFocusId="client-directory-search">
        <ClientWorkspace key={selectedId} embeddedClientId={selectedId} onClose={() => setSelectedId(null)} />
      </SidePanel>}

      <ExportModal
        isOpen={showExport && canExport}
        onClose={() => setShowExport(false)}
        data={clients}
        totalItems={totalItems}
        loadData={loadExport}
        columns={[
          { key: 'full_name', label: t('clients.name') },
          { key: 'contact_phone', label: t('clients.phone') },
          { key: 'contact_email', label: t('clients.email') },
          { key: 'gender', label: t('clientForm.gender') },
          { key: 'birth_date', label: t('clientForm.birthDate'), format: (val) => showDay(val) },
        ]}
        filename={`clients-${today()}`}
        title={t('export.clientReport')}
        reportTypes={[
          t('export.clientProfile'),
          t('export.clientContacts'),
          t('export.clientVisits'),
        ]}
      />

      {showImportModal && canEdit && (
        <ImportClientsModal
          isOpen={showImportModal}
          onClose={() => setShowImportModal(false)}
          onOpenClient={(id) => {
            setShowImportModal(false)
            handleEdit(id)
          }}
        />
      )}

      {showForm && canEdit ? (
        <Card className="p-5 sm:p-6">
          <ClientForm
            key={editingId ?? 'new'}
            clientId={editingId}
            onSuccess={handleSuccess}
            onOpenExisting={handleEdit}
            onCancel={() => {
              setShowForm(false)
              setEditingId(undefined)
            }}
          />
        </Card>
      ) : (
      <Card className="overflow-hidden">
          <div className="space-y-4 border-b border-[var(--workspace-line)] p-4 sm:p-6">
            {segmentsOn && <SavedSegments current={savedFilters} onApply={applySegment} />}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex-1 w-full">
                <Input
                  id="client-directory-search"
                  type="search"
                  maxLength={200}
                  aria-label={t('clients.searchPlaceholder')}
                  placeholder={t('clients.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value)
                    setCurrentPage(1)
                  }}
                  className="w-full"
                />
              </div>
              <div className="flex flex-wrap gap-3 items-center">
                <Select
                  aria-label={t('clientForm.gender')}
                  value={genderFilter || ''}
                  onChange={(e) => {
                    setGenderFilter(e.target.value || null)
                    setCurrentPage(1)
                  }}
                  className="w-full sm:w-auto"
                >
                  <option value="">{t('clients.allGenders')}</option>
                  <option value="male">{t('clients.male')}</option>
                  <option value="female">{t('clients.female')}</option>
                  <option value="other">{t('clients.other')}</option>
                </Select>
                <Select
                  aria-label={t('clients.attendanceFilter')}
                  value={attendanceFilter || ''}
                  onChange={(e) => {
                    setAttendanceFilter(e.target.value || null)
                    setCurrentPage(1)
                  }}
                  className="w-full sm:w-auto"
                >
                  <option value="">{t('clients.attendanceAll')}</option>
                  <option value="no_show">{t('clients.attendanceNoShow')}</option>
                  <option value="late_cancel">{t('clients.attendanceLateCancel')}</option>
                  <option value="online_booking_blocked">{t('clients.attendanceBlocked')}</option>
                </Select>
                {segmentsOn && <ClientSegmentPicker
                  value={segmentFilter}
                  onChange={(segment) => {
                    setSegmentFilter(segment)
                    setCurrentPage(1)
                  }}
                />}
                <ClientTagFilter
                  value={tagFilter}
                  onChange={(tag) => {
                    setTagFilter(tag)
                    setCurrentPage(1)
                  }}
                />
                {fieldsOn && <ClientFieldFilter
                  fieldId={fieldFilter}
                  value={fieldValue}
                  onChange={(id, value) => {
                    setFieldFilter(id)
                    setFieldValue(value)
                    setCurrentPage(1)
                  }}
                />}
                {(searchQuery || genderFilter || attendanceFilter || fieldFilter || tagFilter || segmentFilter) && (
                  <Button
                    onClick={() => {
                      setSearchQuery('')
                      setGenderFilter(null)
                      setAttendanceFilter(null)
                      setFieldFilter(null)
                      setFieldValue('')
                      setTagFilter('')
                      setSegmentFilter('')
                      setCurrentPage(1)
                    }}
                    variant="quiet"
                  >
                    {t('clients.clearFilters')}
                  </Button>
                )}
              </div>
            </div>
          </div>
        {canEdit && <ClientTagBulk clientIds={selectedOnPage} onDone={() => setSelected([])}
          filters={savedFilters as Record<string, unknown>} total={totalItems} />}
        {canEdit && <ClientTaskBulk clientIds={selectedOnPage}
          filters={savedFilters as Record<string, unknown>} total={totalItems} />}
        <div className="overflow-x-auto">
          <table className="w-full table-fixed divide-y divide-[var(--workspace-line)]">
            <thead className="bg-[var(--workspace-bg)]">
              <tr>
                {canEdit && (
                  <th className="w-10 pl-4 sm:pl-5">
                    <input type="checkbox" aria-label={t('clients.selectAll')} checked={allSelected}
                      disabled={clients.length === 0}
                      onChange={() => setSelected(allSelected ? [] : clients.map((client) => client.id))} />
                  </th>
                )}
                <TableSortHeader
                  columnKey="full_name"
                  label={t('clients.name')}
                  currentSort={sortConfig}
                  onSort={handleSort}
                  className="px-4 sm:px-5 sm:w-[40%] md:w-[30%]"
                />
                <TableSortHeader
                  columnKey="contact_phone"
                  label={t('clients.phone')}
                  currentSort={sortConfig}
                  onSort={handleSort}
                  className="px-4 sm:px-5 hidden sm:table-cell md:w-[20%]"
                />
                <TableSortHeader
                  columnKey="contact_email"
                  label={t('clients.email')}
                  currentSort={sortConfig}
                  onSort={handleSort}
                  className="px-4 sm:px-5 hidden md:table-cell"
                />
                <TableSortHeader
                  columnKey="last_visit_at"
                  label={t('clients.lastVisit')}
                  currentSort={sortConfig}
                  onSort={handleSort}
                  className="px-4 sm:px-5 hidden md:table-cell md:w-[16%]"
                />
                <TableSortHeader
                  columnKey="visits_count"
                  label={t('clients.visitsCount')}
                  currentSort={sortConfig}
                  onSort={handleSort}
                  className="px-4 sm:px-5 hidden lg:table-cell lg:w-[10%]"
                />
                <th className="px-4 sm:px-5 py-3 text-left text-xs font-medium uppercase text-[var(--workspace-muted)] hidden lg:table-cell lg:w-[12%]">
                  {t('loyalty.points')}
                </th>

              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--workspace-line)]">
              {!isError && !isLoading && (
                paginatedData.map((client) => (
                <tr key={client.id} className="hover:bg-[var(--workspace-bg)]">
                  {canEdit && (
                    <td className="w-10 pl-4 sm:pl-5">
                      <input type="checkbox" aria-label={`${t('clients.select')}: ${client.full_name}`}
                        checked={selectedOnPage.includes(client.id)} onChange={() => toggle(client.id)} />
                    </td>
                  )}
                  <td className="px-4 py-2 text-sm font-semibold sm:px-5">
                    <button type="button" onClick={() => openWorkspace(client.id)} aria-label={`${t('clients.open')}: ${client.full_name}`}
                      className="group flex w-full min-w-0 items-center gap-3 text-left hover:text-[var(--workspace-accent)]">
                      <Avatar name={client.full_name} seed={client.id} size={32} />
                      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]"><span>{client.full_name}</span>
                        {!!client.attendance?.no_show_count && (
                          <StatusBadge tone="neutral" className="ml-2 align-middle text-[11px] font-normal">
                            {t('clients.noShowBadge').replace('{count}', String(client.attendance.no_show_count))}
                          </StatusBadge>
                        )}
                        <span className="mt-0.5 block text-xs font-normal text-[var(--workspace-muted)] sm:hidden">{client.contact_phone || client.contact_email || '—'}</span>
                      </span>
                      <LuChevronRight className="h-4 w-4 shrink-0 text-[var(--workspace-muted)]" />
                    </button>
                  </td>
                  <td className="px-4 sm:px-5 py-2 truncate text-sm tabular-nums text-[var(--workspace-muted)] hidden sm:table-cell">
                    {client.contact_phone || '-'}
                  </td>
                  <td className="px-4 sm:px-5 py-2 truncate text-sm text-[var(--workspace-muted)] hidden md:table-cell">
                    {client.contact_email || '-'}
                  </td>
                  <td data-last-visit className="px-4 sm:px-5 py-2 truncate text-sm tabular-nums text-[var(--workspace-muted)] hidden md:table-cell">
                    {client.last_visit_at ? visitDay.format(new Date(client.last_visit_at)) : '—'}
                  </td>
                  <td data-visits-count className="px-4 sm:px-5 py-2 text-sm tabular-nums text-[var(--workspace-muted)] hidden lg:table-cell">
                    {client.visits_count ?? 0}
                  </td>
                  <td className="px-4 sm:px-5 py-2 text-sm text-[var(--workspace-muted)] hidden lg:table-cell">
                    <ClientLoyaltyBalance loyalty={client.loyalty} />
                  </td>

                </tr>
                ))
              )}
            </tbody>
          </table>
          {/* states sit outside the table: a colSpan over columns hidden on a phone squeezed the name column */}
          {isError ? <QueryError retry={refetch} />
            : isLoading ? <div className="py-8"><LoadingSpinner /></div>
              : paginatedData.length === 0 && (searchQuery || genderFilter || attendanceFilter || tagFilter || segmentFilter || fieldFilter ? (
                <p className="px-4 py-4 text-center text-[var(--workspace-muted)] sm:px-5">{t('clients.noClientsMatch')}</p>
              ) : (
                // an empty salon: say what to do, not just "nothing found"
                <div className="px-4 py-8 text-center sm:px-5">
                  <p className="font-semibold">{t('clients.emptyTitle')}</p>
                  <p className="mx-auto mt-1 max-w-md text-sm text-[var(--workspace-muted)]">{t('clients.emptyBody')}</p>
                  {canEdit && (
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <Button onClick={() => { setEditingId(undefined); setShowForm(true) }}>{t('onboarding.hint.clients.cta')}</Button>
                      {canImportData(user) && <Link to="/app/import" className="ui-button ui-button-secondary">{t('onboarding.import.cta')}</Link>}
                    </div>
                  )}
                </div>
              ))}
        </div>
        {totalPages > 1 ? (
          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            perPage={perPage}
            onPageChange={setCurrentPage}
            onPerPageChange={(value) => { setPerPage(value); setCurrentPage(1) }}
          />
        ) : (
          <p className="border-t border-[var(--workspace-line)] px-6 py-4 text-xs text-[var(--workspace-muted)]">{t('pagination.range').replace('{start}', String(totalItems ? 1 : 0)).replace('{end}', String(totalItems)).replace('{total}', String(totalItems))}</p>
        )}
      </Card>
      )}
    </div>
  )
}

