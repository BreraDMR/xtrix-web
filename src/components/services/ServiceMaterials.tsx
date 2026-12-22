import { useId, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LuPlus, LuTrash2 } from 'react-icons/lu'
import api from '../../api/client'
import { apiFormErrors } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import FormError from '../FormError'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'

type Row = { key: number; product_id: string; quantity: string }
type Norm = Schema<'ServiceMaterialOut'>

// "30.000" from the api reads as 30 in the field
const plain = (quantity: string) => String(Number(quantity))

/** What one service uses up from the stock (R6): completing a visit writes it off once. */
export default function ServiceMaterials({ serviceId }: { serviceId: number }) {
  const { t } = useTranslation()
  const id = useId()
  const queryClient = useQueryClient()
  const [rows, setRows] = useState<Row[] | null>(null)
  const [nextKey, setNextKey] = useState(1000)
  const [saved, setSaved] = useState(false)

  const norms = useQuery({
    queryKey: ['service-materials', serviceId],
    queryFn: async () => (await api.get<Norm[]>(`/services/${serviceId}/materials`)).data,
  })
  const products = useQuery({
    queryKey: ['products', 'for-norms'],
    queryFn: async () => (await api.get<Schema<'PaginatedResponse_ProductOut_'>>('/products/?page=1&per_page=100')).data.items,
  })
  const save = useMutation({
    mutationFn: async (list: Row[]) => (await api.put<Norm[]>(`/services/${serviceId}/materials`, {
      materials: list.map(row => ({ product_id: Number(row.product_id), quantity: row.quantity.trim().replace(',', '.') })),
    })).data,
    onSuccess: data => {
      queryClient.setQueryData(['service-materials', serviceId], data)
      setRows(null)
      setSaved(true)
    },
  })

  const current: Row[] = rows ?? (norms.data ?? []).map((norm, index) => (
    { key: index, product_id: String(norm.product_id), quantity: plain(norm.quantity) }))
  const edit = (next: Row[]) => { setRows(next); setSaved(false) }
  const change = (key: number, patch: Partial<Row>) => edit(current.map(row => row.key === key ? { ...row, ...patch } : row))
  const complete = current.every(row => row.product_id && Number(row.quantity.replace(',', '.')) > 0)
  const error = save.error ? apiFormErrors(save.error, [], t('serviceMaterials.saveFailed')).general : null

  if (norms.isError || products.isError) return <QueryError retry={() => { void norms.refetch(); void products.refetch() }} />
  if (norms.isLoading || products.isLoading) return <LoadingSpinner size="sm" />

  return (
    <fieldset className="min-w-0 space-y-3">
      <legend className="mb-1 text-sm font-semibold">{t('serviceMaterials.title')}</legend>
      <p className="text-xs text-[var(--workspace-muted)]">{t('serviceMaterials.hint')}</p>
      {current.length === 0 && <p className="text-sm text-[var(--workspace-muted)]">{t('serviceMaterials.none')}</p>}
      {current.map(row => {
        const unit = products.data?.find(product => String(product.id) === row.product_id)?.unit
        return (
          <div key={row.key} className="grid grid-cols-[minmax(0,1fr)_7rem_auto] items-end gap-2">
            <div className="min-w-0">
              <label htmlFor={`${id}-${row.key}-product`} className="mb-1.5 block text-xs font-medium">{t('serviceMaterials.material')}</label>
              <Select id={`${id}-${row.key}-product`} value={row.product_id} onChange={event => change(row.key, { product_id: event.target.value })}>
                <option value="">{t('serviceMaterials.choose')}</option>
                {products.data?.map(product => <option key={product.id} value={product.id}>{product.name}</option>)}
              </Select>
            </div>
            <div className="min-w-0">
              <label htmlFor={`${id}-${row.key}-quantity`} className="mb-1.5 block text-xs font-medium">
                {t('serviceMaterials.quantity')}{unit ? `, ${unit}` : ''}
              </label>
              <Input id={`${id}-${row.key}-quantity`} inputMode="decimal" value={row.quantity}
                onChange={event => change(row.key, { quantity: event.target.value })} />
            </div>
            <Button type="button" variant="secondary" aria-label={t('serviceMaterials.remove')}
              onClick={() => edit(current.filter(other => other.key !== row.key))}><LuTrash2 /></Button>
          </div>
        )
      })}
      {error && <div role="alert"><FormError message={error} /></div>}
      {saved && <p role="status" className="text-xs text-[var(--workspace-muted)]">{t('serviceMaterials.saved')}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" onClick={() => {
          edit([...current, { key: nextKey, product_id: '', quantity: '' }]); setNextKey(nextKey + 1)
        }}><LuPlus />{t('serviceMaterials.add')}</Button>
        <Button type="button" disabled={!rows || !complete || save.isPending} onClick={() => save.mutate(current)}>
          {t('serviceMaterials.save')}
        </Button>
      </div>
    </fieldset>
  )
}
