import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../api/client'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Select from '../ui/Select'
import LoadingSpinner from '../components/LoadingSpinner'
import QueryError from '../components/QueryError'
import WeeklyEditor from '../components/schedules/WeeklyEditor'
import DateExceptions from '../components/schedules/DateExceptions'
import BookingRules from '../components/schedules/BookingRules'
import LeaveRequests from '../components/schedules/LeaveRequests'
import { useAuthStore } from '../store/authStore'
import { useMyBusiness } from '../hooks/useMyBusiness'
import { useMyPermissions } from '../hooks/useMyPermissions'
import { useTranslation } from '../hooks/useTranslation'
import type { TranslationKey } from '../i18n/translations'

type Tab = 'weekly' | 'exceptions' | 'rules' | 'leave'

interface EmployeeRow {
  employee_user_id: number
  employee_user?: { full_name?: string; email?: string | null } | null
}

const TABS: { id: Tab; label: TranslationKey }[] = [
  { id: 'weekly', label: 'schedule.tab.weekly' },
  { id: 'exceptions', label: 'schedule.tab.exceptions' },
  { id: 'rules', label: 'schedule.tab.rules' },
  { id: 'leave', label: 'schedule.tab.leave' },
]

export default function Schedule() {
  const { user } = useAuthStore()
  const { t } = useTranslation()
  const [tab, setTab] = useState<Tab>('weekly')
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const managesBusiness = user?.role === 'admin' || user?.role === 'business_owner'
  // W56: a staff member whose role opens "settings" sees the salon's masters ("view") or keeps them ("edit")
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const { data: myPermissions } = useMyPermissions(user?.id, isStaff)
  const settingsLevel = isStaff && myPermissions?.role ? (myPermissions.sections.settings ?? 'none') : 'none'
  const listsStaff = managesBusiness || settingsLevel !== 'none'
  const canManageSchedule = managesBusiness || user?.role === 'specialist' || listsStaff
  // W59: "settings: edit" in a role also keeps the booking and no-show rules (the api lets only those fields through)
  const canEditBusiness = !!user && (
    user.role === 'admin'
    || ((user.role === 'business_owner' || user.role === 'specialist') && !user.employer_id)
    || settingsLevel === 'edit'
  )

  const { data: business, isLoading: businessLoading, isError: businessError, refetch: refetchBusiness } = useMyBusiness(!!user && canManageSchedule)

  const { data: employees } = useQuery<EmployeeRow[]>({
    queryKey: ['employees', true],
    queryFn: async () => {
      const { data } = await api.get('/employees/', { params: { is_active: true } })
      return Array.isArray(data) ? data : []
    },
    enabled: !!user && listsStaff,
  })

  const specialists = useMemo(() => {
    if (!user) return []
    const rows = [{ id: user.id, name: user.full_name }]
    if (listsStaff) {
      for (const employee of employees ?? []) {
        if (employee.employee_user_id === user.id) continue
        rows.push({
          id: employee.employee_user_id,
          name: employee.employee_user?.full_name
            || employee.employee_user?.email
            || `#${employee.employee_user_id}`,
        })
      }
    }
    return rows
  }, [user, employees, listsStaff])

  const activeId = selectedId && specialists.some((item) => item.id === selectedId)
    ? selectedId
    : specialists[0]?.id
  const timeZone = business?.timezone ?? 'UTC'
  const readOnly = !managesBusiness && activeId !== user?.id && settingsLevel === 'view'

  if (!user || !canManageSchedule) {
    return (
      <Card className="p-5">
        <h1 className="page-title">{t('schedule.title')}</h1>
        <p className="mt-2 text-sm text-[var(--workspace-muted)]">{t('schedule.noAccess')}</p>
      </Card>
    )
  }

  if (businessError) return <QueryError retry={refetchBusiness} />

  return (
    <div>
      <div className="page-toolbar">
        <div>
          <h1 className="page-title">{t('schedule.title')}</h1>
          <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('schedule.subtitle')}</p>
        </div>
        <div className="text-sm text-[var(--workspace-muted)]">
          {t('schedule.timezone')}: <span className="font-medium text-[var(--workspace-ink)]">{timeZone}</span>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className="w-full max-w-xs text-sm">
          <span className="mb-1 block">{t('schedule.specialist')}</span>
          <Select
            value={activeId ?? ''}
            onChange={(event) => setSelectedId(Number(event.target.value))}
            disabled={specialists.length < 2}
          >
            {specialists.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </Select>
        </label>
        <div role="tablist" aria-label={t('schedule.title')} className="flex flex-wrap gap-2">
          {TABS.map((item) => (
            <Button
              key={item.id}
              role="tab"
              aria-selected={tab === item.id}
              variant={tab === item.id ? 'primary' : 'quiet'}
              onClick={() => setTab(item.id)}
            >
              {t(item.label)}
            </Button>
          ))}
        </div>
      </div>

      {businessLoading && (
        <div className="flex h-40 items-center justify-center"><LoadingSpinner size="lg" /></div>
      )}
      {!businessLoading && activeId !== undefined && tab === 'weekly' && (
        <WeeklyEditor key={`weekly-${activeId}`} specialistId={activeId} readOnly={readOnly}
          others={managesBusiness || settingsLevel === 'edit' ? specialists.filter((item) => item.id !== activeId) : []} />
      )}
      {!businessLoading && activeId !== undefined && tab === 'exceptions' && (
        <DateExceptions key={`exceptions-${activeId}`} specialistId={activeId} timeZone={timeZone} readOnly={readOnly} />
      )}
      {!businessLoading && tab === 'rules' && (
        <BookingRules
          key={`rules-${business?.id ?? 'none'}`}
          business={business ?? null}
          canEdit={canEditBusiness}
        />
      )}
      {!businessLoading && tab === 'leave' && <LeaveRequests />}
    </div>
  )
}
