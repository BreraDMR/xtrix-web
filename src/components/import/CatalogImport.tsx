import { useId, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { LuDownload } from 'react-icons/lu'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import { useAuthStore } from '../../store/authStore'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Select from '../../ui/Select'

type Result = Schema<'CatalogImportOut'>
type Kind = 'services' | 'products' | 'employees' | 'balances'

const KINDS: { id: Kind; label: TranslationKey; hint: TranslationKey; salonOnly: boolean }[] = [
  { id: 'services', label: 'catalogImport.kind.services', hint: 'catalogImport.hint.services', salonOnly: false },
  { id: 'products', label: 'catalogImport.kind.products', hint: 'catalogImport.hint.products', salonOnly: true },
  { id: 'employees', label: 'catalogImport.kind.employees', hint: 'catalogImport.hint.employees', salonOnly: true },
  { id: 'balances', label: 'catalogImport.kind.balances', hint: 'catalogImport.hint.balances', salonOnly: true },
]

const ACTION: Record<string, TranslationKey> = {
  create: 'catalogImport.action.create', update: 'catalogImport.action.update',
  unchanged: 'catalogImport.action.unchanged', error: 'catalogImport.action.error',
}

/** Services, products, staff and loyalty balances from a file (R8): check first, then import the good rows. */
export default function CatalogImport() {
  const { t } = useTranslation()
  const id = useId()
  const user = useAuthStore(state => state.user)
  const queryClient = useQueryClient()
  const kinds = KINDS.filter(kind => !kind.salonOnly || !!user?.business_id)
  const [kind, setKind] = useState<Kind>('services')
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const current = kinds.find(item => item.id === kind) ?? kinds[0]

  const reason = (code: string) => t(`catalogImport.error.${code}` as TranslationKey, code)

  const send = async (apply: boolean) => {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', file, file.name)
      const { data } = await api.post<Result>(`/businesses/me/imports/catalog/${current.id}`, form, {
        headers: { 'Content-Type': 'multipart/form-data' }, params: { apply },
      })
      setResult(data)
      if (apply) await queryClient.invalidateQueries()
    } catch (err) {
      setResult(null)
      setError(apiErrorMessage(err, t('catalogImport.failed')))
    } finally {
      setBusy(false)
    }
  }

  const downloadErrors = () => {
    if (!result) return
    const quote = (value: string) => `"${value.replace(/"/g, '""')}"`
    const lines = [[t('catalogImport.row'), t('catalogImport.name'), t('catalogImport.problem')].map(quote).join(';'),
      ...result.rows.filter(row => row.errors?.length).map(row =>
        [String(row.row_number), row.key ?? '', (row.errors ?? []).map(reason).join(', ')].map(quote).join(';'))]
    const url = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${current.id}-errors.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const writable = result && !result.applied ? result.counts.create + result.counts.update : 0
  return (
    <Card className="space-y-4 p-5">
      <div>
        <h2 className="text-base font-semibold">{t('catalogImport.title')}</h2>
        <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('catalogImport.description')}</p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0">
          <label htmlFor={`${id}-kind`} className="mb-1.5 block text-xs font-medium">{t('catalogImport.kind')}</label>
          <Select id={`${id}-kind`} value={current.id} onChange={event => { setKind(event.target.value as Kind); setResult(null) }}>
            {kinds.map(item => <option key={item.id} value={item.id}>{t(item.label)}</option>)}
          </Select>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-file`} className="mb-1.5 block text-xs font-medium">{t('catalogImport.file')}</label>
          <input id={`${id}-file`} type="file" accept=".csv,.xlsx" className="block text-sm"
            onChange={event => { setFile(event.target.files?.[0] ?? null); setResult(null) }} />
        </div>
        <Button variant="secondary" disabled={!file || busy} onClick={() => void send(false)}>{t('catalogImport.check')}</Button>
      </div>
      <p className="text-xs text-[var(--workspace-muted)]">{t(current.hint)}</p>
      {error && <p role="alert" className="rounded-md bg-[var(--tint-red)] p-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}

      {result && (
        <div className="space-y-3">
          <p role="status" className="text-sm">
            {(result.applied ? t('catalogImport.done') : t('catalogImport.summary'))
              .replace('{create}', String(result.counts.create)).replace('{update}', String(result.counts.update))
              .replace('{unchanged}', String(result.counts.unchanged)).replace('{error}', String(result.counts.error))}
          </p>
          <div className="max-h-96 overflow-auto">
            <table aria-label={t('catalogImport.rows')} className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs text-[var(--workspace-muted)]">
                  <th className="py-1 pr-3 font-medium">{t('catalogImport.row')}</th>
                  <th className="py-1 pr-3 font-medium">{t('catalogImport.name')}</th>
                  <th className="py-1 font-medium">{t('catalogImport.result')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--workspace-line)]">
                {result.rows.map(row => (
                  <tr key={row.row_number}>
                    <td className="py-1 pr-3 tabular-nums">{row.row_number}</td>
                    <td className="py-1 pr-3 [overflow-wrap:anywhere]">{row.key ?? '—'}</td>
                    <td className={`py-1 ${row.action === 'error' ? 'text-[var(--tint-red-ink)]' : ''}`}>
                      {row.action === 'error' ? (row.errors ?? []).map(reason).join(', ') : t(ACTION[row.action])}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-2">
            {writable > 0 && (
              <Button disabled={busy} onClick={() => void send(true)}>
                {t('catalogImport.apply').replace('{n}', String(writable))}
              </Button>
            )}
            {result.counts.error > 0 && (
              <Button variant="secondary" onClick={downloadErrors}><LuDownload />{t('catalogImport.downloadErrors')}</Button>
            )}
          </div>
        </div>
      )}
    </Card>
  )
}
