import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import { formatCurrency, type Currency } from '../../utils/currency'
import { INTL_LOCALE } from '../booking/intl'

type Account = Schema<'MoneyAccountOut'>
type Statement = Schema<'StatementOut'>
type ImportResult = Schema<'StatementImportOut'>
const KINDS = ['cash', 'bank', 'card', 'other'] as const
const METHODS = ['cash', 'card', 'transfer', 'other'] as const
const ACCOUNTS_KEY = ['money-accounts']

type Panel = { type: 'new' } | { type: 'transfer' } | { type: 'entry'; account: Account } | { type: 'import'; account: Account } | null

// The salon's money accounts (I3): cash desk, bank, terminal. Completed visits and expenses land on the
// account of their payment method; transfers and corrections are recorded here, bank statements imported.
// Without `canManage` (a role with "money: view", W53) it only shows the balances and statements.
export default function MoneyAccountsCard({ canManage = true }: { canManage?: boolean }) {
  const { t, locale } = useTranslation()
  const queryClient = useQueryClient()
  const accounts = useQuery<Account[]>({
    queryKey: ACCOUNTS_KEY,
    queryFn: async () => (await api.get<Account[]>('/businesses/me/accounts')).data,
  })
  const [panel, setPanel] = useState<Panel>(null)
  const [statementOf, setStatementOf] = useState<number | null>(null)
  const statement = useQuery<Statement>({
    queryKey: ['money-account-statement', statementOf],
    queryFn: async () => (await api.get<Statement>(`/businesses/me/accounts/${statementOf}/statement`)).data,
    enabled: statementOf !== null,
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // forms
  const [name, setName] = useState('')
  const [kind, setKind] = useState<string>('cash')
  const [methods, setMethods] = useState<string[]>([])
  const [opening, setOpening] = useState('0')
  // XT-1168: the balance counts visits and expenses from this day; today unless the owner picks another
  const today = () => new Date().toLocaleDateString('sv-SE')
  const [openingDate, setOpeningDate] = useState(today)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [statementFile, setStatementFile] = useState<File | null>(null)
  const [imported, setImported] = useState<ImportResult | null>(null)

  if (!Array.isArray(accounts.data)) return null
  const since = (day: string) => new Date(`${day}T00:00:00`).toLocaleDateString(INTL_LOCALE[locale], { day: 'numeric', month: 'long', year: 'numeric' })
  const money = (value: string | number, currency: string) => formatCurrency(Number(value), currency as Currency)

  const open = (next: Panel) => {
    setError('')
    setAmount('')
    setNote('')
    setStatementFile(null)
    setImported(null)
    setPanel(next)
  }

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
      await queryClient.invalidateQueries({ queryKey: ACCOUNTS_KEY })
      await queryClient.invalidateQueries({ queryKey: ['money-account-statement'] })
      setPanel(null)
    } catch (err) {
      setError(apiErrorMessage(err, t('accounts.failed')))
    } finally {
      setBusy(false)
    }
  }

  const create = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    void run(() => api.post('/businesses/me/accounts', { name: name.trim(), kind, payment_methods: methods,
      opening_balance: opening || '0', opening_date: openingDate || today() }))
  }

  const move = (event: FormEvent) => {
    event.preventDefault()
    void run(() => api.post('/businesses/me/accounts/transfers', { from_account_id: Number(from), to_account_id: Number(to),
      amount, ...(note.trim() ? { note: note.trim() } : {}) }))
  }

  const correct = (event: FormEvent, account: Account) => {
    event.preventDefault()
    void run(() => api.post(`/businesses/me/accounts/${account.id}/entries`, { amount, reason: note.trim() }))
  }

  const sendStatement = async (account: Account, file: File, apply: boolean) => {
    const form = new FormData()
    form.append('file', file)
    return (await api.post<ImportResult>(`/businesses/me/accounts/${account.id}/import`, form, { params: { apply } })).data
  }

  const preview = async (account: Account, file: File | undefined) => {
    if (!file) return
    setStatementFile(file)
    setImported(null)
    setBusy(true)
    setError('')
    try {
      setImported(await sendStatement(account, file, false))
    } catch (err) {
      setError(apiErrorMessage(err, t('accounts.failed')))
    } finally {
      setBusy(false)
    }
  }

  const importStatus = (line: ImportResult['lines'][number]) => {
    if (line.status !== 'matched') return t(`accounts.importStatus.${line.status}` as TranslationKey)
    const what = line.match_kind === 'visit' || line.match_kind === 'tip' || line.match_kind === 'expense'
      || line.match_kind === 'sale'
      ? t(`accounts.line.${line.match_kind}`).replace('{id}', String(line.match_ref_id)).toLowerCase()
      : t(`accounts.line.${line.match_kind ?? 'entry'}` as TranslationKey).toLowerCase()
    return t('accounts.importStatus.matched').replace('{what}', what)
  }

  const lineLabel = (line: Statement['lines'][number]) => {
    if (line.kind === 'visit') return t('accounts.line.visit').replace('{id}', String(line.ref_id))
    if (line.kind === 'tip') return t('accounts.line.tip').replace('{id}', String(line.ref_id))
    if (line.kind === 'expense') return t('accounts.line.expense').replace('{id}', String(line.ref_id))
    if (line.kind === 'sale') return t('accounts.line.sale').replace('{id}', String(line.ref_id))
    if (line.kind === 'transfer') return line.note || t('accounts.line.transfer')
    if (line.kind === 'import') return line.note || t('accounts.line.import')
    return line.note || t('accounts.line.entry')
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[17px] font-semibold tracking-[-0.02em]">{t('accounts.title')}</h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">{t('accounts.hint')}</p>
      <ul className="grid gap-3">
        {accounts.data.map((account) => (
          <li key={account.id} className="rounded-md border border-[var(--workspace-line)] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="font-medium">{account.name}</span>
                <span className="block text-xs text-[var(--workspace-muted)]">
                  {t(`accounts.kind.${account.kind}` as TranslationKey)}
                  {account.payment_methods.length > 0 && ` · ${account.payment_methods.map((m) => t(`accounts.method.${m}` as TranslationKey)).join(', ')}`}
                  {` · ${t('accounts.since').replace('{date}', since(account.opening_date))}`}
                </span>
              </div>
              <span className="font-semibold tabular-nums">{money(account.balance, account.currency)}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => setStatementOf(statementOf === account.id ? null : account.id)}>
                {t('accounts.statement')}
              </Button>
              {canManage && <>
                <Button variant="secondary" onClick={() => open({ type: 'entry', account })}>{t('accounts.correction')}</Button>
                <Button variant="secondary" onClick={() => open({ type: 'import', account })}>{t('accounts.import')}</Button>
              </>}
            </div>
            {panel?.type === 'import' && panel.account.id === account.id && (
              <div className="mt-3 grid gap-2">
                <label htmlFor={`statement-file-${account.id}`} className="text-sm">{t('accounts.importFile')}</label>
                <input id={`statement-file-${account.id}`} type="file" accept=".csv,.gpc,.txt,text/csv" disabled={busy}
                  onChange={(e) => void preview(account, e.target.files?.[0])} />
                <p className="text-xs text-[var(--workspace-muted)]">{t('accounts.importHint')}</p>
                {imported && (
                  <>
                    <table className="w-full text-sm">
                      <tbody>
                        {imported.lines.map((line, index) => (
                          <tr key={`${index}-${line.external_ref}`}>
                            <td className="pr-2 text-xs text-[var(--workspace-muted)]">{new Date(line.date).toLocaleDateString()}</td>
                            <td>{line.note}</td>
                            <td className="text-right tabular-nums">{money(line.amount, account.currency)}</td>
                            <td className="pl-2 text-xs">{importStatus(line)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {imported.new > 0 && statementFile ? (
                      <div>
                        <Button disabled={busy} onClick={() => void run(() => sendStatement(account, statementFile, true))}>
                          {t('accounts.importApply').replace('{n}', String(imported.new))}
                        </Button>
                      </div>
                    ) : <p className="text-sm">{t('accounts.importNothing')}</p>}
                  </>
                )}
              </div>
            )}
            {panel?.type === 'entry' && panel.account.id === account.id && (
              <form onSubmit={(e) => correct(e, account)} className="mt-3 grid max-w-md gap-2">
                <label htmlFor={`entry-amount-${account.id}`} className="text-sm">{t('accounts.entryAmount')}</label>
                <Input id={`entry-amount-${account.id}`} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
                <label htmlFor={`entry-reason-${account.id}`} className="text-sm">{t('accounts.reason')}</label>
                <Input id={`entry-reason-${account.id}`} value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} />
                <div><Button type="submit" disabled={busy || !amount || note.trim().length < 3}>{t('accounts.record')}</Button></div>
              </form>
            )}
            {statementOf === account.id && statement.data && (
              <table className="mt-3 w-full text-sm">
                <tbody>
                  <tr><td colSpan={2}>{t('accounts.openingBalance')}</td>
                    <td className="text-right tabular-nums">{money(statement.data.opening_balance, account.currency)}</td></tr>
                  {statement.data.lines.map((line) => (
                    <tr key={`${line.kind}-${line.ref_id}`}>
                      <td className="pr-2 text-xs text-[var(--workspace-muted)]">{new Date(line.date).toLocaleDateString()}</td>
                      <td>{lineLabel(line)}</td>
                      <td className="text-right tabular-nums">{money(line.amount, account.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </li>
        ))}
      </ul>
      {canManage && <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => open({ type: 'new' })}>{t('accounts.new')}</Button>
        {accounts.data.length > 1 && <Button variant="secondary" onClick={() => open({ type: 'transfer' })}>{t('accounts.transfer')}</Button>}
      </div>}
      {panel?.type === 'new' && (
        <form onSubmit={create} className="mt-4 grid max-w-md gap-2">
          <label htmlFor="account-name" className="text-sm">{t('accounts.name')}</label>
          <Input id="account-name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="account-kind" className="text-sm">{t('accounts.kindLabel')}</label>
          <select id="account-kind" value={kind} onChange={(e) => setKind(e.target.value)} className="rounded-md border px-2 py-1">
            {KINDS.map((k) => <option key={k} value={k}>{t(`accounts.kind.${k}` as TranslationKey)}</option>)}
          </select>
          <fieldset className="grid gap-1">
            <legend className="text-sm">{t('accounts.methods')}</legend>
            {METHODS.map((m) => (
              <label key={m} className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={methods.includes(m)}
                  onChange={(e) => setMethods(e.target.checked ? [...methods, m] : methods.filter((x) => x !== m))} />
                {t(`accounts.method.${m}` as TranslationKey)}
              </label>
            ))}
          </fieldset>
          <label htmlFor="account-opening" className="text-sm">{t('accounts.openingBalance')}</label>
          <Input id="account-opening" inputMode="decimal" value={opening} onChange={(e) => setOpening(e.target.value)} />
          <label htmlFor="account-opening-date" className="text-sm">{t('accounts.openingDate')}</label>
          <Input id="account-opening-date" type="date" max={today()} value={openingDate}
            aria-describedby="account-opening-date-hint" onChange={(e) => setOpeningDate(e.target.value)} />
          <p id="account-opening-date-hint" className="text-xs text-[var(--workspace-muted)]">{t('accounts.openingDateHint')}</p>
          <div><Button type="submit" disabled={busy || !name.trim()}>{t('accounts.open')}</Button></div>
        </form>
      )}
      {panel?.type === 'transfer' && (
        <form onSubmit={move} className="mt-4 grid max-w-md gap-2">
          <label htmlFor="transfer-from" className="text-sm">{t('accounts.from')}</label>
          <select id="transfer-from" value={from} onChange={(e) => setFrom(e.target.value)} className="rounded-md border px-2 py-1">
            <option value="" />
            {accounts.data.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
          <label htmlFor="transfer-to" className="text-sm">{t('accounts.to')}</label>
          <select id="transfer-to" value={to} onChange={(e) => setTo(e.target.value)} className="rounded-md border px-2 py-1">
            <option value="" />
            {accounts.data.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
          <label htmlFor="transfer-amount" className="text-sm">{t('accounts.amount')}</label>
          <Input id="transfer-amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <label htmlFor="transfer-note" className="text-sm">{t('accounts.note')}</label>
          <Input id="transfer-note" value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} />
          <div><Button type="submit" disabled={busy || !from || !to || !amount}>{t('accounts.move')}</Button></div>
        </form>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
