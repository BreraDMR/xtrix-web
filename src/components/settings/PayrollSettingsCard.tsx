import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../../ui/Card'
import Select from '../../ui/Select'
import Input from '../../ui/Input'
import Button from '../../ui/Button'
import { useTranslation } from '../../hooks/useTranslation'
import { usePayrollSettings, useUpdatePayrollSettings } from '../../hooks/usePayrollSettings'
import { apiErrorMessage } from '../../api/errors'
import type { MaterialsMode } from '../../api/types'
import type { TranslationKey } from '../../i18n/translations'

const MODES: MaterialsMode[] = ['none', 'full', 'commission']

// Owner-only: how payroll treats materials, tips (F1.1) and product sales (R1). A period keeps the rules it was first counted with.
export default function PayrollSettingsCard() {
  const { t } = useTranslation()
  const { data: settings } = usePayrollSettings()
  const update = useUpdatePayrollSettings()
  const [share, setShare] = useState('')
  const [salesShare, setSalesShare] = useState('')

  useEffect(() => {
    if (settings) {
      setShare(String(settings.tips_share))
      setSalesShare(String(settings.sales_share))
    }
  }, [settings])

  if (!settings) return null
  const shareValue = Number(share)
  const percentValid = (raw: string) => {
    const value = Number(raw)
    return raw.trim() !== '' && Number.isFinite(value) && value >= 0 && value <= 100
  }
  const shareValid = percentValid(share)
  const salesValue = Number(salesShare)
  const salesValid = percentValid(salesShare)

  return (
    <Card id="settings-payroll" className="scroll-mt-6 p-5 sm:p-6 target:border-[var(--workspace-accent)]">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)] mb-3">{t('settings.payroll')}</h2>
      <p className="text-xs leading-relaxed text-[var(--workspace-muted)] mb-2">{t('settings.payroll_description')}</p>
      <Link to="/app/payroll-rules" className="mb-4 inline-block text-sm font-medium text-[var(--workspace-accent)]">
        {t('settings.payroll_rules_link')}
      </Link>
      <div className="space-y-4">
        <div>
          <label htmlFor="payroll-materials" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('settings.payroll_materials')}
          </label>
          <Select
            id="payroll-materials"
            value={settings.materials_mode}
            onChange={(e) => update.mutate({ materials_mode: e.target.value as MaterialsMode })}
            disabled={update.isPending}
            className="mt-1 w-full"
          >
            {MODES.map((mode) => (
              <option key={mode} value={mode}>{t(`settings.payroll_materials_${mode}` as TranslationKey)}</option>
            ))}
          </Select>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <label className="text-sm font-medium text-[var(--workspace-ink)]">{t('settings.payroll_tips')}</label>
            <p className="text-xs text-[var(--workspace-muted)]">{t('settings.payroll_tips_description')}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-label={t('settings.payroll_tips')}
            aria-checked={settings.tips_enabled}
            onClick={() => update.mutate({ tips_enabled: !settings.tips_enabled })}
            disabled={update.isPending}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              settings.tips_enabled ? 'bg-[var(--workspace-accent)]' : 'bg-gray-300 dark:bg-gray-600'
            } ${update.isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.tips_enabled ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
        {settings.tips_enabled && (
          <div>
            <label htmlFor="payroll-tips-share" className="text-sm font-medium text-[var(--workspace-ink)]">
              {t('settings.payroll_tips_share')}
            </label>
            <div className="mt-1 flex gap-2">
              <Input id="payroll-tips-share" type="number" min={0} max={100} step="0.01" value={share}
                     aria-invalid={!shareValid} onChange={(e) => setShare(e.target.value)} className="w-32" />
              <Button variant="secondary" disabled={!shareValid || update.isPending || shareValue === settings.tips_share}
                      onClick={() => update.mutate({ tips_share: shareValue })}>
                {t('common.save')}
              </Button>
            </div>
          </div>
        )}
        <div>
          <label htmlFor="payroll-sales-share" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('settings.payroll_sales_share')}
          </label>
          <p className="text-xs text-[var(--workspace-muted)]">{t('settings.payroll_sales_share_description')}</p>
          <div className="mt-1 flex gap-2">
            <Input id="payroll-sales-share" type="number" min={0} max={100} step="0.01" value={salesShare}
                   aria-invalid={!salesValid} onChange={(e) => setSalesShare(e.target.value)} className="w-32" />
            <Button variant="secondary" aria-label={t('settings.payroll_sales_share_save')}
                    disabled={!salesValid || update.isPending || salesValue === settings.sales_share}
                    onClick={() => update.mutate({ sales_share: salesValue })}>
              {t('common.save')}
            </Button>
          </div>
        </div>
        {update.isSuccess && <p className="text-sm text-[var(--tint-green-ink)]">{t('settings.saved')}</p>}
        {update.isError && (
          <p className="text-sm text-[var(--tint-red-ink)]">{apiErrorMessage(update.error, t('settings.error_saving'))}</p>
        )}
      </div>
    </Card>
  )
}
