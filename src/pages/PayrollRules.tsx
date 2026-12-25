import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import LoadingSpinner from '../components/LoadingSpinner'
import AdjustmentTemplatesCard from '../components/AdjustmentTemplatesCard'
import { fetchAllServices } from '../api/services'
import { apiErrorMessage, apiErrorStatus } from '../api/errors'
import NoAccess from '../components/NoAccess'
import { useTranslation } from '../hooks/useTranslation'
import { useArchive, usePayrollRules, usePayrollSchemes, useSaveRule, useSaveScheme } from '../hooks/usePayrollRules'
import type { PayrollRuleIn, PayrollRuleOut, PayrollSchemeIn, PayrollSchemeOut } from '../api/types'
import { CURRENCIES } from '../utils/currency'
import type { TranslationKey } from '../i18n/translations'

type PayKind = 'percent' | 'fixed'
interface OverrideRow { target: 'category' | 'service'; category: string; serviceId: string; kind: PayKind; value: string }
interface RuleForm {
  name: string; currency: string; kind: PayKind; value: string; overrides: OverrideRow[]
  baseSalary: string; attendanceKind: '' | 'hour' | 'shift'; attendanceValue: string; minimum: string
}
interface StepRow { ruleId: string; metric: 'revenue' | 'services'; scope: 'employee' | 'salon'; above: string; currency: string }
interface SchemeForm { name: string; kind: 'normal' | 'planned'; ruleId: string; steps: StepRow[] }

const EMPTY_RULE: RuleForm = { name: '', currency: '', kind: 'percent', value: '', overrides: [], baseSalary: '',
  attendanceKind: '', attendanceValue: '', minimum: '' }
const num = (value: string) => (value.trim() === '' ? 0 : Number(value))

function ruleForm(rule: PayrollRuleOut): RuleForm {
  const d = rule.definition
  return {
    name: rule.name, currency: rule.currency ?? '', kind: d.services.kind as PayKind, value: String(Number(d.services.value)),
    overrides: (d.overrides ?? []).map((o) => ({
      target: o.service_id ? 'service' : 'category', category: o.category ?? '', serviceId: o.service_id ? String(o.service_id) : '',
      kind: o.kind as PayKind, value: String(Number(o.value)),
    })),
    baseSalary: Number(d.base_salary) ? String(Number(d.base_salary)) : '',
    attendanceKind: (d.attendance?.kind as RuleForm['attendanceKind']) ?? '',
    attendanceValue: d.attendance ? String(Number(d.attendance.value)) : '',
    minimum: Number(d.minimum) ? String(Number(d.minimum)) : '',
  }
}

function ruleBody(form: RuleForm): PayrollRuleIn {
  return {
    name: form.name.trim(), currency: form.currency || null,
    definition: {
      services: { kind: form.kind, value: num(form.value) },
      overrides: form.overrides.map((o) => ({
        kind: o.kind, value: num(o.value),
        ...(o.target === 'service' ? { service_id: Number(o.serviceId) } : { category: o.category.trim() }),
      })),
      base_salary: num(form.baseSalary), minimum: num(form.minimum),
      attendance: form.attendanceKind ? { kind: form.attendanceKind, value: num(form.attendanceValue) } : null,
    },
  }
}

function schemeBody(form: SchemeForm): PayrollSchemeIn {
  return {
    name: form.name.trim(), kind: form.kind, rule_id: Number(form.ruleId),
    steps: form.kind === 'planned' ? form.steps.map((s) => ({
      rule_id: Number(s.ruleId),
      criterion: { metric: s.metric, scope: s.scope, above: num(s.above), ...(s.metric === 'revenue' ? { currency: s.currency } : {}) },
    })) : [],
  }
}

export default function PayrollRules() {
  const { t } = useTranslation()
  const { data: rules, isLoading, error: rulesError } = usePayrollRules()
  const { data: schemes } = usePayrollSchemes()
  const { data: services = [] } = useQuery({ queryKey: ['services-all'], queryFn: ({ signal }) => fetchAllServices(signal) })
  const saveRule = useSaveRule()
  const saveScheme = useSaveScheme()
  const archiveRule = useArchive('rules')
  const archiveScheme = useArchive('schemes')
  const [rule, setRule] = useState<{ id?: number; form: RuleForm } | null>(null)
  const [scheme, setScheme] = useState<{ id?: number; form: SchemeForm } | null>(null)

  if (isLoading) return <div className="flex justify-center p-10"><LoadingSpinner size="lg" /></div>
  // XT-1160: closed to this person - no empty lists with buttons that would fail
  if (apiErrorStatus(rulesError) === 403) return (
    <div className="space-y-6 p-4 sm:p-6">
      <h1 className="page-title">{t('payroll.title')}</h1>
      <NoAccess />
    </div>
  )
  const ruleName = (id: number) => rules?.find((r) => r.id === id)?.name ?? `#${id}`
  const setRuleForm = (patch: Partial<RuleForm>) => rule && setRule({ ...rule, form: { ...rule.form, ...patch } })
  const setOverride = (index: number, patch: Partial<OverrideRow>) => rule && setRuleForm({
    overrides: rule.form.overrides.map((o, i) => (i === index ? { ...o, ...patch } : o)) })
  const setSchemeForm = (patch: Partial<SchemeForm>) => scheme && setScheme({ ...scheme, form: { ...scheme.form, ...patch } })
  const setStep = (index: number, patch: Partial<StepRow>) => scheme && setSchemeForm({
    steps: scheme.form.steps.map((s, i) => (i === index ? { ...s, ...patch } : s)) })
  const payLabel = (kind: string, value: string | number, currency?: string | null) =>
    kind === 'percent' ? `${Number(value)} %` : `${Number(value)} ${currency ?? ''} ${t('payroll.per_service')}`

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div>
        <Link to="/app/settings#settings-payroll" className="text-sm text-[var(--workspace-accent)]">← {t('settings.payroll')}</Link>
        <h1 className="page-title">{t('payroll.title')}</h1>
        <p className="text-sm text-[var(--workspace-muted)]">{t('payroll.intro')}</p>
      </div>

      <Card className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold">{t('payroll.rules')}</h2>
          <Button variant="secondary" onClick={() => setRule({ form: EMPTY_RULE })}>{t('payroll.add_rule')}</Button>
        </div>
        {rules?.length ? (
          <ul className="divide-y divide-[var(--workspace-line)]">
            {rules.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <div>
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-[var(--workspace-muted)]">
                    {payLabel(r.definition.services.kind, r.definition.services.value, r.currency)}
                    {r.definition.overrides?.length ? ` · ${t('payroll.own_values')}: ${r.definition.overrides.length}` : ''}
                    {Number(r.definition.base_salary) ? ` · ${t('payroll.base_salary')}: ${Number(r.definition.base_salary)} ${r.currency}` : ''}
                    {Number(r.definition.minimum) ? ` · ${t('payroll.minimum')}: ${Number(r.definition.minimum)} ${r.currency}` : ''}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => setRule({ id: r.id, form: ruleForm(r) })}>{t('common.edit')}</Button>
                  <Button variant="secondary" disabled={archiveRule.isPending}
                          onClick={() => confirm(t('payroll.archive_confirm')) && archiveRule.mutate(r.id)}>{t('payroll.archive')}</Button>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-[var(--workspace-muted)]">{t('payroll.no_rules')}</p>}
        {archiveRule.isError && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(archiveRule.error, t('payroll.save_error'))}</p>}

        {rule && (
          <form className="mt-4 space-y-3 border-t border-[var(--workspace-line)] pt-4" onSubmit={(e) => {
            e.preventDefault()
            saveRule.mutate({ id: rule.id, body: ruleBody(rule.form) }, { onSuccess: () => setRule(null) })
          }}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm">{t('payroll.name')}
                <Input required value={rule.form.name} onChange={(e) => setRuleForm({ name: e.target.value })} className="mt-1 w-full" />
              </label>
              <label className="text-sm">{t('payroll.currency')}
                <Select value={rule.form.currency} onChange={(e) => setRuleForm({ currency: e.target.value })} className="mt-1 w-full">
                  <option value="">{t('payroll.currency_none')}</option>
                  {CURRENCIES.map((code) => <option key={code} value={code}>{code}</option>)}
                </Select>
              </label>
            </div>
            <fieldset className="grid gap-3 sm:grid-cols-2">
              <legend className="mb-1 text-sm font-medium">{t('payroll.services')}</legend>
              <Select aria-label={t('payroll.services_kind')} value={rule.form.kind}
                      onChange={(e) => setRuleForm({ kind: e.target.value as PayKind })}>
                <option value="percent">{t('payroll.kind_percent')}</option>
                <option value="fixed">{t('payroll.kind_fixed')}</option>
              </Select>
              <Input aria-label={t('payroll.services_value')} type="number" min={0} step="0.01" required value={rule.form.value}
                     onChange={(e) => setRuleForm({ value: e.target.value })} />
            </fieldset>
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">{t('payroll.own_values')}</legend>
              {rule.form.overrides.map((o, i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-[8rem_1fr_8rem_7rem_auto]">
                  <Select aria-label={t('payroll.target')} value={o.target} onChange={(e) => setOverride(i, { target: e.target.value as OverrideRow['target'] })}>
                    <option value="category">{t('payroll.target_category')}</option>
                    <option value="service">{t('payroll.target_service')}</option>
                  </Select>
                  {o.target === 'category'
                    ? <Input aria-label={t('payroll.target_category')} required value={o.category} onChange={(e) => setOverride(i, { category: e.target.value })} />
                    : (
                      <Select aria-label={t('payroll.target_service')} required value={o.serviceId} onChange={(e) => setOverride(i, { serviceId: e.target.value })}>
                        <option value="">—</option>
                        {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                      </Select>
                    )}
                  <Select aria-label={t('payroll.services_kind')} value={o.kind} onChange={(e) => setOverride(i, { kind: e.target.value as PayKind })}>
                    <option value="percent">{t('payroll.kind_percent')}</option>
                    <option value="fixed">{t('payroll.kind_fixed')}</option>
                  </Select>
                  <Input aria-label={t('payroll.services_value')} type="number" min={0} step="0.01" required value={o.value}
                         onChange={(e) => setOverride(i, { value: e.target.value })} />
                  <Button variant="secondary" type="button" onClick={() => setRuleForm({ overrides: rule.form.overrides.filter((_, j) => j !== i) })}>
                    {t('payroll.remove')}
                  </Button>
                </div>
              ))}
              <Button variant="secondary" type="button" onClick={() => setRuleForm({ overrides: [...rule.form.overrides,
                { target: 'category', category: '', serviceId: '', kind: 'percent', value: '' }] })}>{t('payroll.add_own_value')}</Button>
            </fieldset>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="text-sm">{t('payroll.base_salary')}
                <Input type="number" min={0} step="0.01" value={rule.form.baseSalary} onChange={(e) => setRuleForm({ baseSalary: e.target.value })} className="mt-1 w-full" />
              </label>
              <label className="text-sm">{t('payroll.attendance')}
                <Select value={rule.form.attendanceKind} onChange={(e) => setRuleForm({ attendanceKind: e.target.value as RuleForm['attendanceKind'] })} className="mt-1 w-full">
                  <option value="">{t('payroll.attendance_none')}</option>
                  <option value="hour">{t('payroll.attendance_hour')}</option>
                  <option value="shift">{t('payroll.attendance_shift')}</option>
                </Select>
                {rule.form.attendanceKind && (
                  <Input aria-label={t('payroll.attendance_value')} type="number" min={0} step="0.01" required value={rule.form.attendanceValue}
                         onChange={(e) => setRuleForm({ attendanceValue: e.target.value })} className="mt-1 w-full" />
                )}
              </label>
              <label className="text-sm">{t('payroll.minimum')}
                <Input type="number" min={0} step="0.01" value={rule.form.minimum} onChange={(e) => setRuleForm({ minimum: e.target.value })} className="mt-1 w-full" />
              </label>
            </div>
            <p className="text-xs text-[var(--workspace-muted)]">{t('payroll.rule_hint')}</p>
            {saveRule.isError && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(saveRule.error, t('payroll.save_error'))}</p>}
            <div className="flex gap-2">
              <Button type="submit" disabled={saveRule.isPending}>{t('common.save')}</Button>
              <Button variant="secondary" type="button" onClick={() => setRule(null)}>{t('common.cancel')}</Button>
            </div>
          </form>
        )}
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold">{t('payroll.schemes')}</h2>
          <Button variant="secondary" disabled={!rules?.length}
                  onClick={() => setScheme({ form: { name: '', kind: 'normal', ruleId: String(rules?.[0]?.id ?? ''), steps: [] } })}>
            {t('payroll.add_scheme')}
          </Button>
        </div>
        {schemes?.length ? (
          <ul className="divide-y divide-[var(--workspace-line)]">
            {schemes.map((s: PayrollSchemeOut) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-[var(--workspace-muted)]">
                    {t(`payroll.kind_${s.kind}` as TranslationKey)} · {t('payroll.default_rule')}: {ruleName(s.rule_id)}
                    {s.steps?.length ? ` · ${t('payroll.criteria')}: ${s.steps.length}` : ''}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => setScheme({ id: s.id, form: {
                    name: s.name, kind: s.kind as SchemeForm['kind'], ruleId: String(s.rule_id),
                    steps: (s.steps ?? []).map((step) => ({ ruleId: String(step.rule_id), metric: step.criterion.metric,
                      scope: step.criterion.scope, above: String(Number(step.criterion.above)), currency: step.criterion.currency ?? '' })),
                  } })}>{t('common.edit')}</Button>
                  <Button variant="secondary" disabled={archiveScheme.isPending}
                          onClick={() => confirm(t('payroll.archive_confirm')) && archiveScheme.mutate(s.id)}>{t('payroll.archive')}</Button>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-[var(--workspace-muted)]">{t('payroll.no_schemes')}</p>}
        {archiveScheme.isError && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(archiveScheme.error, t('payroll.save_error'))}</p>}

        {scheme && (
          <form className="mt-4 space-y-3 border-t border-[var(--workspace-line)] pt-4" onSubmit={(e) => {
            e.preventDefault()
            saveScheme.mutate({ id: scheme.id, body: schemeBody(scheme.form) }, { onSuccess: () => setScheme(null) })
          }}>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="text-sm">{t('payroll.name')}
                <Input required value={scheme.form.name} onChange={(e) => setSchemeForm({ name: e.target.value })} className="mt-1 w-full" />
              </label>
              <label className="text-sm">{t('payroll.scheme_kind')}
                <Select value={scheme.form.kind} onChange={(e) => {
                  const kind = e.target.value as SchemeForm['kind']
                  setSchemeForm({ kind, steps: kind === 'planned' && !scheme.form.steps.length
                    ? [{ ruleId: scheme.form.ruleId, metric: 'revenue', scope: 'employee', above: '', currency: '' }] : scheme.form.steps })
                }} className="mt-1 w-full">
                  <option value="normal">{t('payroll.kind_normal')}</option>
                  <option value="planned">{t('payroll.kind_planned')}</option>
                </Select>
              </label>
              <label className="text-sm">{t('payroll.default_rule')}
                <Select value={scheme.form.ruleId} onChange={(e) => setSchemeForm({ ruleId: e.target.value })} className="mt-1 w-full">
                  {rules?.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </Select>
              </label>
            </div>
            {scheme.form.kind === 'planned' && (
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium">{t('payroll.criteria')}</legend>
                <p className="text-xs text-[var(--workspace-muted)]">{t('payroll.criteria_hint')}</p>
                {scheme.form.steps.map((s, i) => (
                  <div key={i} className="grid gap-2 sm:grid-cols-[2rem_9rem_9rem_7rem_6rem_1fr_auto]">
                    <span className="self-center text-sm">{i + 1}.</span>
                    <Select aria-label={t('payroll.metric')} value={s.metric} onChange={(e) => setStep(i, { metric: e.target.value as StepRow['metric'] })}>
                      <option value="revenue">{t('payroll.metric_revenue')}</option>
                      <option value="services">{t('payroll.metric_services')}</option>
                    </Select>
                    <Select aria-label={t('payroll.scope')} value={s.scope} onChange={(e) => setStep(i, { scope: e.target.value as StepRow['scope'] })}>
                      <option value="employee">{t('payroll.scope_employee')}</option>
                      <option value="salon">{t('payroll.scope_salon')}</option>
                    </Select>
                    <Input aria-label={t('payroll.above')} type="number" min={0} step="0.01" required value={s.above}
                           onChange={(e) => setStep(i, { above: e.target.value })} />
                    {s.metric === 'revenue' ? (
                      <Select aria-label={t('payroll.currency')} required value={s.currency} onChange={(e) => setStep(i, { currency: e.target.value })}>
                        <option value="">—</option>
                        {CURRENCIES.map((code) => <option key={code} value={code}>{code}</option>)}
                      </Select>
                    ) : <span />}
                    <Select aria-label={t('payroll.step_rule')} value={s.ruleId} onChange={(e) => setStep(i, { ruleId: e.target.value })}>
                      {rules?.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </Select>
                    <Button variant="secondary" type="button" disabled={scheme.form.steps.length < 2}
                            onClick={() => setSchemeForm({ steps: scheme.form.steps.filter((_, j) => j !== i) })}>{t('payroll.remove')}</Button>
                  </div>
                ))}
                <Button variant="secondary" type="button" onClick={() => setSchemeForm({ steps: [...scheme.form.steps,
                  { ruleId: scheme.form.ruleId, metric: 'revenue', scope: 'employee', above: '', currency: '' }] })}>{t('payroll.add_criterion')}</Button>
              </fieldset>
            )}
            {saveScheme.isError && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(saveScheme.error, t('payroll.save_error'))}</p>}
            <div className="flex gap-2">
              <Button type="submit" disabled={saveScheme.isPending}>{t('common.save')}</Button>
              <Button variant="secondary" type="button" onClick={() => setScheme(null)}>{t('common.cancel')}</Button>
            </div>
          </form>
        )}
      </Card>

      <AdjustmentTemplatesCard />
    </div>
  )
}
