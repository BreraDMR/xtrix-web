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
import { formatMoney } from '../../utils/currency'

type Product = Schema<'ProductOut'>
type Location = Schema<'StockLocationOut'>
type Movement = Schema<'StockMovementOut'>
type Sale = Schema<'ProductSaleOut'>
type Levels = Schema<'ProductStockLevelsOut'>
type Employee = Schema<'EmployeeOut'>
type Operation = 'receipt' | 'transfer' | 'count' | 'sale'
const OPERATIONS: Operation[] = ['receipt', 'transfer', 'count', 'sale']
const METHODS = ['cash', 'card', 'transfer', 'other'] as const
const MAIN = 'main'

// "main" in a select means the salon's main location (null in the API)
const locationId = (value: string) => (value === MAIN ? null : Number(value))
const requestId = () => (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`)

// Stock by location (I4): extra locations, receipts, transfers, counts, sales and the stock journal.
// canCredit: the owner credits a counter sale to a master (reads the staff list); staff selling are credited themselves
export default function StockCard({ products, canManage, canCredit = canManage }: { products: Product[]; canManage: boolean; canCredit?: boolean }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const locations = useQuery<Location[]>({
    queryKey: ['stock-locations'],
    queryFn: async () => (await api.get<Location[]>('/stock/locations')).data,
  })
  const journal = useQuery<Movement[]>({
    queryKey: ['stock-movements'],
    queryFn: async () => (await api.get<Movement[]>('/stock/movements')).data,
  })
  const sales = useQuery<Sale[]>({
    queryKey: ['stock-sales'],
    queryFn: async () => (await api.get<Sale[]>('/stock/sales')).data,
  })
  const [productId, setProductId] = useState('')
  const [operation, setOperation] = useState<Operation>('receipt')
  // the owner or an admin sells over the counter and may credit the sale to a master
  const masters = useQuery<Employee[]>({
    queryKey: ['employees', 'active'],
    queryFn: async () => (await api.get<Employee[]>('/employees/', { params: { is_active: true } })).data,
    enabled: canCredit && operation === 'sale',
  })
  const levels = useQuery<Levels>({
    queryKey: ['stock-levels', productId],
    queryFn: async () => (await api.get<Levels>(`/stock/products/${productId}`)).data,
    enabled: productId !== '',
  })
  const [from, setFrom] = useState(MAIN)
  const [to, setTo] = useState(MAIN)
  const [quantity, setQuantity] = useState('')
  const [unitCost, setUnitCost] = useState('')
  const [supplier, setSupplier] = useState('')
  const [method, setMethod] = useState<string>('cash')
  // the master a sale counts for in payroll (R1); empty - the API decides (the visit's master or the staff member)
  const [specialist, setSpecialist] = useState('')
  const [newLocation, setNewLocation] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // one id per sale being typed: a double click or a retry never sells twice
  const [saleRequest, setSaleRequest] = useState(requestId)

  const places = locations.data ?? []
  const placeName = (id: number | null | undefined) =>
    id == null ? t('stock.main') : (places.find((place) => place.id === id)?.name ?? `#${id}`)
  const productName = (id: number) => products.find((product) => product.id === id)?.name ?? `#${id}`

  const run = async (action: () => Promise<unknown>, after?: () => void) => {
    setBusy(true)
    setError('')
    try {
      await action()
      after?.()
      await Promise.all(['stock-locations', 'stock-movements', 'stock-sales', 'stock-levels', 'products']
        .map((key) => queryClient.invalidateQueries({ queryKey: [key] })))
    } catch (err) {
      setError(apiErrorMessage(err, t('stock.failed')))
    } finally {
      setBusy(false)
    }
  }

  const addLocation = (event: FormEvent) => {
    event.preventDefault()
    if (!newLocation.trim()) return
    void run(() => api.post('/stock/locations', { name: newLocation.trim() }), () => setNewLocation(''))
  }

  const save = (event: FormEvent) => {
    event.preventDefault()
    const product_id = Number(productId)
    const clear = () => { setQuantity(''); setUnitCost(''); setSupplier('') }
    if (operation === 'receipt') {
      void run(() => api.post('/stock/receipts', { product_id, location_id: locationId(to), quantity,
        ...(unitCost ? { unit_cost: unitCost } : {}), ...(supplier.trim() ? { supplier: supplier.trim() } : {}) }), clear)
    } else if (operation === 'transfer') {
      void run(() => api.post('/stock/transfers', { product_id, from_location_id: locationId(from),
        to_location_id: locationId(to), quantity }), clear)
    } else if (operation === 'count') {
      void run(() => api.post('/stock/counts', { location_id: locationId(from), lines: [{ product_id, counted: quantity }] }), clear)
    } else {
      void run(() => api.post('/stock/sales', { product_id, location_id: locationId(from), quantity, payment_method: method,
        ...(unitCost ? { unit_price: unitCost } : {}), ...(specialist ? { specialist_id: Number(specialist) } : {}),
        client_request_id: saleRequest }), () => { clear(); setSpecialist(''); setSaleRequest(requestId()) })
    }
  }

  const voidSale = (sale: Sale) => {
    const reason = window.prompt(t('stock.voidReason'))
    if (!reason || reason.trim().length < 3) return
    void run(() => api.post(`/stock/sales/${sale.id}/void`, { reason: reason.trim() }))
  }

  const placeOptions = (
    <>
      <option value={MAIN}>{t('stock.main')}</option>
      {places.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}
    </>
  )
  const select = 'rounded-md border px-2 py-1'

  return (
    <Card className="mt-4 p-5 sm:p-6">
      <h2 className="mb-1 text-[17px] font-semibold tracking-[-0.02em]">{t('stock.title')}</h2>
      <p className="mb-4 text-sm text-[var(--workspace-muted)]">{t('stock.hint')}</p>

      <section aria-label={t('stock.locations')} className="mb-4">
        <h3 className="mb-2 text-sm font-semibold">{t('stock.locations')}</h3>
        <ul className="flex flex-wrap gap-2 text-sm">
          <li className="rounded-md border border-[var(--workspace-line)] px-2 py-1">{t('stock.main')}</li>
          {places.map((place) => (
            <li key={place.id} className="flex items-center gap-1 rounded-md border border-[var(--workspace-line)] px-2 py-1">
              <span>{place.name}</span>
              {canManage && (
                <button type="button" className="text-xs text-[var(--workspace-muted)]" aria-label={`${t('stock.removeLocation')} ${place.name}`}
                  onClick={() => void run(() => api.delete(`/stock/locations/${place.id}`))}>×</button>
              )}
            </li>
          ))}
        </ul>
        {canManage && (
          <form onSubmit={addLocation} className="mt-2 flex flex-wrap items-end gap-2">
            <div className="grid gap-1">
              <label htmlFor="stock-new-location" className="text-sm">{t('stock.newLocation')}</label>
              <Input id="stock-new-location" value={newLocation} maxLength={60} onChange={(e) => setNewLocation(e.target.value)} />
            </div>
            <Button type="submit" variant="secondary" disabled={busy || !newLocation.trim()}>{t('stock.addLocation')}</Button>
          </form>
        )}
      </section>

      <section aria-label={t('stock.byLocation')} className="mb-4 grid max-w-md gap-2">
        <label htmlFor="stock-product" className="text-sm">{t('stock.product')}</label>
        <select id="stock-product" value={productId} onChange={(e) => setProductId(e.target.value)} className={select}>
          <option value="" />
          {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
        </select>
        {levels.data && (
          <ul className="text-sm">
            {levels.data.levels.map((level) => (
              <li key={level.location_id ?? MAIN}>{`${placeName(level.location_id)}: ${Number(level.quantity)}`}</li>
            ))}
          </ul>
        )}
        {canManage && productId && (
          <form onSubmit={save} className="grid gap-2">
            <label htmlFor="stock-operation" className="text-sm">{t('stock.operation')}</label>
            <select id="stock-operation" value={operation} onChange={(e) => setOperation(e.target.value as Operation)} className={select}>
              {OPERATIONS.map((op) => <option key={op} value={op}>{t(`stock.op.${op}` as TranslationKey)}</option>)}
            </select>
            {(operation === 'transfer' || operation === 'sale') && (
              <>
                <label htmlFor="stock-from" className="text-sm">{t('stock.from')}</label>
                <select id="stock-from" value={from} onChange={(e) => setFrom(e.target.value)} className={select}>{placeOptions}</select>
              </>
            )}
            {operation === 'count' && (
              <>
                <label htmlFor="stock-count-location" className="text-sm">{t('stock.location')}</label>
                <select id="stock-count-location" value={from} onChange={(e) => setFrom(e.target.value)} className={select}>{placeOptions}</select>
              </>
            )}
            {(operation === 'transfer' || operation === 'receipt') && (
              <>
                <label htmlFor="stock-to" className="text-sm">{t('stock.to')}</label>
                <select id="stock-to" value={to} onChange={(e) => setTo(e.target.value)} className={select}>{placeOptions}</select>
              </>
            )}
            <label htmlFor="stock-quantity" className="text-sm">{t(operation === 'count' ? 'stock.counted' : 'stock.quantity')}</label>
            <Input id="stock-quantity" inputMode="decimal" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            {(operation === 'receipt' || operation === 'sale') && (
              <>
                <label htmlFor="stock-price" className="text-sm">{t(operation === 'sale' ? 'stock.salePrice' : 'stock.unitCost')}</label>
                <Input id="stock-price" inputMode="decimal" value={unitCost} onChange={(e) => setUnitCost(e.target.value)} />
              </>
            )}
            {operation === 'receipt' && (
              <>
                <label htmlFor="stock-supplier" className="text-sm">{t('stock.supplier')}</label>
                <Input id="stock-supplier" value={supplier} maxLength={120} onChange={(e) => setSupplier(e.target.value)} />
              </>
            )}
            {operation === 'sale' && (
              <>
                <label htmlFor="stock-method" className="text-sm">{t('stock.paymentMethod')}</label>
                <select id="stock-method" value={method} onChange={(e) => setMethod(e.target.value)} className={select}>
                  {METHODS.map((m) => <option key={m} value={m}>{t(`accounts.method.${m}` as TranslationKey)}</option>)}
                </select>
                {canCredit && (masters.data ?? []).length > 0 && (
                  <>
                    <label htmlFor="stock-specialist" className="text-sm">{t('stock.specialist')}</label>
                    <select id="stock-specialist" value={specialist} onChange={(e) => setSpecialist(e.target.value)} className={select}>
                      <option value="">{t('stock.specialistNone')}</option>
                      {(masters.data ?? []).map((employee) => (
                        <option key={employee.id} value={employee.employee_user_id}>
                          {String(employee.employee_user?.full_name ?? `#${employee.employee_user_id}`)}
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </>
            )}
            <div><Button type="submit" disabled={busy || !quantity}>{t('stock.save')}</Button></div>
          </form>
        )}
        {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
      </section>

      <section aria-label={t('stock.sales')} className="mb-4">
        <h3 className="mb-2 text-sm font-semibold">{t('stock.sales')}</h3>
        <ul className="grid gap-1 text-sm">
          {(sales.data ?? []).map((sale) => (
            <li key={sale.id} className="flex flex-wrap items-center justify-between gap-2">
              <span className={sale.voided ? 'line-through' : ''}>
                {`${new Date(sale.sold_at).toLocaleDateString()} · ${productName(sale.product_id)} × ${Number(sale.quantity)} · ${formatMoney(Number(sale.total), sale.currency)}`}
              </span>
              {canManage && !sale.voided && (
                <Button variant="quiet" className="min-h-8 px-1.5 py-1 text-xs" onClick={() => voidSale(sale)}>{t('stock.void')}</Button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label={t('stock.journal')}>
        <h3 className="mb-2 text-sm font-semibold">{t('stock.journal')}</h3>
        <ul className="grid gap-1 text-sm">
          {(journal.data ?? []).map((move) => (
            <li key={move.id}>
              {`${new Date(move.occurred_at).toLocaleDateString()} · ${t(`stock.kind.${move.kind}` as TranslationKey)} · ${productName(move.product_id)} · ${Number(move.quantity)}`}
              {move.kind === 'transfer' && ` · ${placeName(move.from_location_id)} → ${placeName(move.to_location_id)}`}
              {move.supplier && ` · ${move.supplier}`}
              {move.unit_cost && move.kind === 'receipt' && ` · ${move.unit_cost} ${move.currency ?? ''}`}
            </li>
          ))}
        </ul>
      </section>
    </Card>
  )
}
