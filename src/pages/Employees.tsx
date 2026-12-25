import QueryError from '../components/QueryError'
import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import type { EmployeeOut, Schema } from '../api/types'
import LoadingSpinner from '../components/LoadingSpinner'
import EmployeeForm from '../components/EmployeeForm'
import TableSortHeader from '../components/TableSortHeader'
import TablePagination from '../components/TablePagination'
import ExportButton from '../components/ExportButton'
import { useTranslation } from '../hooks/useTranslation'
import type { TranslationKey } from '../i18n/translations'
import { useAuthStore } from '../store/authStore'
import { useMyPermissions } from '../hooks/useMyPermissions'
import { useWorkspaceAccessContext } from '../hooks/useWorkspaceAccess'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import { formatCurrency } from '../utils/currency'
import SidePanel from '../ui/SidePanel'
import { sortData, SortConfig } from '../utils/table'
import { today } from '../utils/dates'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { LuPlus } from 'react-icons/lu'

type Employee = EmployeeOut
function contact(employee: Employee, field: 'full_name' | 'email' | 'phone'): string {
  const value = employee.employee_user?.[field]
  return typeof value === 'string' ? value : ''
}

export default function Employees() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { user, sessionRevision } = useAuthStore()
  const access = useWorkspaceAccessContext()
  const canManageEmployees = user?.role === 'admin' || user?.role === 'business_owner'
  const canEdit = canManageEmployees && (!access || access.crm_mode === 'full')
  // W51: a role that opens "payroll" sees the staff list to pay them; hiring, editing and firing stay the owner's
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const permissions = useMyPermissions(user?.id, isStaff).data
  const canSeeStaff = canManageEmployees || (isStaff && !!permissions?.role && (permissions.sections.payroll ?? 'none') !== 'none')
  const queryClient = useQueryClient()
  const currency = useBusinessCurrency()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | undefined>()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeOnly, setActiveOnly] = useState(true)
  const [sortConfig, setSortConfig] = useState<SortConfig<Employee>>({ key: null, direction: null })
  const [currentPage, setCurrentPage] = useState(1)
  const [perPage, setPerPage] = useState(20)

  useEffect(() => {
    if (!canEdit) { setShowForm(false); setEditingId(undefined) }
  }, [canEdit])

  // I1: the role under the position; the same list the roles card reads. Without it no role is shown.
  const { data: salonRoles } = useQuery<Schema<'SalonRolesOut'>>({
    queryKey: ['businesses-me-roles'],
    queryFn: async () => (await api.get<Schema<'SalonRolesOut'>>('/businesses/me/roles')).data,
    enabled: canManageEmployees,
  })
  const roleName = (ref?: string | null) => {
    const role = ref ? salonRoles?.roles.find((item) => item.ref === ref) : undefined
    if (!role) return ''
    return role.builtin ? t(`roles.ready.${role.ref}` as TranslationKey) : role.name
  }
  const { data: employees, isLoading, isError, refetch } = useQuery<Employee[]>({
    queryKey: ['employees', activeOnly, sessionRevision, user?.id, user?.business_id, user?.employer_id],
    queryFn: async ({ signal }) => {
      const checkSession = () => {
        const state = useAuthStore.getState()
        if (signal.aborted || state.sessionRevision !== sessionRevision || state.user?.id !== user?.id ||
            state.user?.business_id !== user?.business_id || state.user?.employer_id !== user?.employer_id) throw new Error('Session changed')
      }
      const rows: Employee[] = []
      const ids = new Set<number>()
      // This endpoint has array pages, with no total/pages envelope.
      for (let page = 1; page <= 10000; page++) {
        checkSession()
        const { data } = await api.get<Employee[]>('/employees/', { params: { is_active: activeOnly, page, per_page: 100 }, signal })
        checkSession()
        if (!Array.isArray(data) || data.length > 100) throw new Error('Invalid employee page')
        for (const employee of data) {
          if (!Number.isInteger(employee.id) || ids.has(employee.id)) throw new Error('Employee data changed')
          ids.add(employee.id)
          rows.push(employee)
        }
        if (data.length < 100) return rows
      }
      throw new Error('Incomplete employee directory')
    },
    enabled: canSeeStaff,
  })

  const fireEmployeeMutation = useMutation({
    mutationFn: async (employeeId: number) => { await api.delete(`/employees/${employeeId}`) },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['employees'] }) },
  })
  const filteredEmployees = useMemo(() => {
    const needle = searchQuery.toLowerCase()
    const filtered = (employees ?? []).filter(employee => [contact(employee, 'full_name'), contact(employee, 'email'),
      contact(employee, 'phone'), employee.position ?? ''].some(value => value.toLowerCase().includes(needle)))
    return sortData(filtered, sortConfig)
  }, [employees, searchQuery, sortConfig])
  const totalItems = filteredEmployees.length
  const totalPages = Math.ceil(totalItems / perPage)
  const paginatedData = filteredEmployees.slice((currentPage - 1) * perPage, currentPage * perPage)
  useEffect(() => {
    if (!isLoading && !isError && currentPage > Math.max(1, totalPages)) setCurrentPage(Math.max(1, totalPages))
  }, [isLoading, isError, currentPage, totalPages])
  const handleSort = (key: keyof Employee) => {
    setSortConfig(previous => previous.key === key && previous.direction === 'desc' ? { key: null, direction: null }
      : { key, direction: previous.key === key && previous.direction === 'asc' ? 'desc' : 'asc' })
    setCurrentPage(1)
  }

  if (!canSeeStaff) return <Card className="p-5"><p>{t('employees.access_denied')}</p></Card>

  return (
    <div className="min-w-0">
      <div className="page-toolbar">
        <div className="flex min-w-0 items-center gap-3">
          <h1 className="page-title">{t('employees.title')}</h1>
          <span className="rounded border border-[var(--workspace-line)] px-2 py-0.5 text-xs tabular-nums text-[var(--workspace-muted)]">{isLoading || isError ? '—' : totalItems}</span>
        </div>
        {canEdit && <Button onClick={() => { setEditingId(undefined); setShowForm(true) }}><LuPlus />{t('employees.add_employee')}</Button>}
      </div>
      <Card className="min-w-0 overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-[var(--workspace-line)] p-4">
          <div className="min-w-0 flex-1 basis-60 sm:max-w-sm">
            <Input id="employee-directory-search" type="search" aria-label={t('employees.search_placeholder')} placeholder={t('employees.search_placeholder')}
              value={searchQuery} onChange={event => { setSearchQuery(event.target.value); setCurrentPage(1) }} />
          </div>
          <Select aria-label={t('employees.status')} className="w-auto max-w-full" value={activeOnly ? 'active' : 'inactive'}
            onChange={event => { setActiveOnly(event.target.value === 'active'); setCurrentPage(1) }}>
            <option value="active">{t('employees.active')}</option><option value="inactive">{t('employees.inactive')}</option>
          </Select>
          {!isError && !isLoading && filteredEmployees.length > 0 && <div className="ml-auto"><ExportButton data={filteredEmployees}
            columns={[
              { key: 'employee_user', label: t('employees.employee'), format: value => typeof value?.full_name === 'string' ? value.full_name : t('employees.unknown') },
              { key: 'employee_user', label: t('register.email'), format: value => typeof value?.email === 'string' ? value.email : '-' },
              { key: 'position', label: t('employees.position') },
              { key: 'commission_percentage', label: t('employees.commission'), format: value => value == null ? '-' : `${value}%` },
              { key: 'base_salary', label: t('employees.base_salary'), format: value => value == null ? '-' : formatCurrency(value, currency) },
              { key: 'is_active', label: t('employees.status'), format: value => value ? t('employees.active') : t('employees.inactive') },
              { key: 'hired_at', label: t('employees.hired_at'), format: value => value ? new Date(value).toLocaleDateString() : '-' },
            ]} filename={`employees-${today()}`} title={t('export.employeesReport')} reportTypes={[t('export.employeesReport')]} dataType="filtered" /></div>}
        </div>
        {fireEmployeeMutation.isError && <p role="alert" className="px-4 py-3 text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(fireEmployeeMutation.error, t('common.error_saving'))}</p>}
        <div role="region" aria-label={t('employees.title')} tabIndex={0} className="overflow-x-auto">
          <table className="w-full min-w-[960px] table-fixed">
            <thead className="bg-[var(--workspace-bg)]">
              <tr>
                <th scope="col" className="w-[24%] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-[var(--workspace-muted)]">{t('employees.employee')}</th>
                <TableSortHeader columnKey="position" label={t('employees.position')} currentSort={sortConfig} onSort={handleSort} className="w-[14%] px-4" />
                <TableSortHeader columnKey="commission_percentage" label={t('employees.commission')} currentSort={sortConfig} onSort={handleSort} className="w-[11%] px-4" />
                <TableSortHeader columnKey="base_salary" label={t('employees.base_salary')} currentSort={sortConfig} onSort={handleSort} className="w-[14%] px-4" />
                <th scope="col" className="w-[10%] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-[var(--workspace-muted)]">{t('employees.status')}</th>
                <TableSortHeader columnKey="hired_at" label={t('employees.hired_at')} currentSort={sortConfig} onSort={handleSort} className="w-[12%] px-4" />
                <th scope="col" className="w-[15%] px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-[var(--workspace-muted)]">{t('employees.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--workspace-line)]">
              {!isError && !isLoading && paginatedData.map(employee => <tr key={employee.id} className="hover:bg-[var(--workspace-bg)]">
                      <td className="px-4 py-3 align-top">
                        <p className="text-sm font-medium [overflow-wrap:anywhere]">{contact(employee, 'full_name') || t('employees.unknown')}</p>
                        <p className="mt-0.5 text-xs text-[var(--workspace-muted)] [overflow-wrap:anywhere]">{contact(employee, 'email')}</p>
                        {contact(employee, 'phone') && <p className="mt-0.5 text-xs text-[var(--workspace-muted)]">{contact(employee, 'phone')}</p>}
                      </td>
                      <td className="px-4 py-3 align-top text-sm text-[var(--workspace-muted)] [overflow-wrap:anywhere]">{employee.position || '-'}
                        {roleName(employee.role) && <p className="mt-0.5 text-xs">{roleName(employee.role)}</p>}</td>
                      <td className="px-4 py-3 align-top text-sm tabular-nums">{employee.commission_percentage == null ? '-' : `${employee.commission_percentage}%`}</td>
                      <td className="px-4 py-3 align-top text-sm tabular-nums">{employee.base_salary == null ? '-' : formatCurrency(employee.base_salary, currency)}</td>
                      <td className="px-4 py-3 align-top"><span className={`inline-flex rounded px-2 py-1 text-xs ${employee.is_active ? 'bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent)]' : 'bg-[var(--workspace-bg)] text-[var(--workspace-muted)]'}`}>{t(employee.is_active ? 'employees.active' : 'employees.inactive')}</span></td>
                      <td className="px-4 py-3 align-top text-xs text-[var(--workspace-muted)]">{employee.hired_at ? new Date(employee.hired_at).toLocaleDateString() : '-'}</td>
                      <td className="px-3 py-2 align-top"><div className="flex flex-col items-end gap-1">
                        {canEdit && <Button variant="quiet" className="min-h-8 px-2 py-1 text-xs" onClick={() => { setEditingId(employee.id); setShowForm(true) }}>{t('common.edit')}</Button>}
                        <Button variant="quiet" className="min-h-8 px-2 py-1 text-xs" onClick={() => navigate(`/employees/${employee.id}/salary`)}>{t('employees.salary')}</Button>
                        {canEdit && employee.is_active && <Button variant="quiet" disabled={fireEmployeeMutation.isPending} className="min-h-8 px-2 py-1 text-xs text-[var(--tint-red-ink)]"
                          onClick={() => { if (window.confirm(t('employees.confirm_fire').replace('{name}', contact(employee, 'full_name') || t('employees.unknown')))) fireEmployeeMutation.mutate(employee.id) }}>{t('employees.fire')}</Button>}
                      </div></td>
                    </tr>)}
            </tbody>
          </table>
          {/* states sit outside the table: centred across its 960 px they ended up off a phone screen */}
          {isError ? <QueryError retry={refetch} />
            : isLoading ? <div className="py-8"><LoadingSpinner /></div>
              : paginatedData.length === 0 && <p className="px-4 py-10 text-center text-sm text-[var(--workspace-muted)]">{t('employees.no_employees')}</p>}
        </div>
        {!isLoading && !isError && totalPages > 1 && <TablePagination currentPage={currentPage} totalPages={totalPages} totalItems={totalItems}
          perPage={perPage} onPageChange={setCurrentPage} onPerPageChange={setPerPage} />}
      </Card>
      {canEdit && showForm && <SidePanel fallbackFocusId="employee-directory-search" title={t(editingId ? 'employees.edit_employee' : 'employees.add_employee')}
        onClose={() => { setShowForm(false); setEditingId(undefined); queryClient.invalidateQueries({ queryKey: ['employees'] }) }}>
        <EmployeeForm employeeId={editingId} onSuccess={() => { setShowForm(false); setEditingId(undefined); queryClient.invalidateQueries({ queryKey: ['employees'] }) }}
          onCancel={() => { setShowForm(false); setEditingId(undefined) }} />
      </SidePanel>}
    </div>
  )
}
