import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import { apiErrorMessage } from '../api/errors'
import { useTranslation } from '../hooks/useTranslation'
import { useAssign, useAssignments, usePayrollSchemes, useUnassign } from '../hooks/usePayrollRules'

// The employee's payroll scheme from a date (F1.2). Without one the employee's own percent and base count.
export default function PayrollSchemeCard({ employeeId }: { employeeId: number }) {
  const { t } = useTranslation()
  const { data: assignments = [] } = useAssignments(employeeId)
  const { data: schemes = [] } = usePayrollSchemes()
  const assign = useAssign(employeeId)
  const unassign = useUnassign(employeeId)
  const [schemeId, setSchemeId] = useState('')
  const [from, setFrom] = useState('')
  const name = (id: number) => schemes.find((s) => s.id === id)?.name ?? `#${id}`
  const error = assign.error ?? unassign.error

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-2 text-[15px] font-semibold">{t('payroll.employee_scheme')}</h2>
      {assignments.length ? (
        <ul className="mb-3 space-y-1 text-sm">
          {assignments.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-2">
              <span>{t('payroll.from_date')} {new Date(a.valid_from).toLocaleDateString()}: <strong>{name(a.scheme_id)}</strong></span>
              <Button variant="secondary" disabled={unassign.isPending}
                      onClick={() => confirm(t('payroll.unassign_confirm')) && unassign.mutate(a.id)}>{t('payroll.remove')}</Button>
            </li>
          ))}
        </ul>
      ) : <p className="mb-3 text-sm text-[var(--workspace-muted)]">{t('payroll.no_scheme')}</p>}
      {schemes.length ? (
        <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => {
          e.preventDefault()
          assign.mutate({ scheme_id: Number(schemeId), valid_from: new Date(`${from}T00:00:00`).toISOString() },
            { onSuccess: () => { setSchemeId(''); setFrom('') } })
        }}>
          <Select aria-label={t('payroll.scheme')} required value={schemeId} onChange={(e) => setSchemeId(e.target.value)}>
            <option value="">{t('payroll.choose_scheme')}</option>
            {schemes.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </Select>
          <Input aria-label={t('payroll.from_date')} type="date" required value={from} onChange={(e) => setFrom(e.target.value)} />
          <Button type="submit" variant="secondary" disabled={assign.isPending}>{t('payroll.assign')}</Button>
        </form>
      ) : (
        <Link to="/app/payroll-rules" className="text-sm text-[var(--workspace-accent)]">{t('settings.payroll_rules_link')}</Link>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(error, t('payroll.save_error'))}</p>}
    </Card>
  )
}
