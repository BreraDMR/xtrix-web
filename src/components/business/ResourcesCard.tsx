import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import { fetchAllServices } from '../../api/services'
import type { Schema, ServiceOut } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'

type Resource = Schema<'ResourceOut'>

const RESOURCES_KEY = ['business', 'resources']

// Rooms and equipment (H5): a linked service takes one unit for its time. Owner-level; the api checks it too.
export default function ResourcesCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const resources = useQuery<Resource[]>({
    queryKey: RESOURCES_KEY,
    queryFn: async () => (await api.get<Resource[]>('/businesses/me/resources')).data,
  })
  const services = useQuery<ServiceOut[]>({
    queryKey: ['business', 'resources', 'services'],
    queryFn: ({ signal }) => fetchAllServices(signal),
  })
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [picked, setPicked] = useState<number[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const count = Number(quantity)
  const ready = name.trim().length > 0 && Number.isInteger(count) && count >= 1 && count <= 100
  const refresh = () => queryClient.invalidateQueries({ queryKey: RESOURCES_KEY })
  const toggled = (ids: number[], id: number) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id].sort((a, b) => a - b))

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await action()
      await refresh()
      return true
    } catch (err) {
      setError(apiErrorMessage(err, t('business.resources.failed')))
      return false
    } finally {
      setBusy(false)
    }
  }

  const add = async () => {
    const done = await run(() => api.post('/businesses/me/resources', { name: name.trim(), quantity: count, service_ids: picked }))
    if (done) {
      setName('')
      setQuantity('1')
      setPicked([])
    }
  }

  const link = (resource: Resource, serviceId: number) => run(() => api.put(`/businesses/me/resources/${resource.id}`, {
    name: resource.name, quantity: resource.quantity, service_ids: toggled(resource.service_ids, serviceId),
  }))

  const remove = (resource: Resource) => {
    if (!window.confirm(t('business.resources.confirmRemove').replace('{name}', resource.name))) return
    void run(() => api.delete(`/businesses/me/resources/${resource.id}`))
  }

  const serviceList = services.data ?? []

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">
        {t('business.resources.title')}
      </h2>
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('business.resources.hint')}</p>

      {resources.data && resources.data.length === 0 && (
        <p className="mt-4 text-sm text-[var(--workspace-muted)]">{t('business.resources.empty')}</p>
      )}
      {resources.data && resources.data.length > 0 && (
        <ul className="mt-4 divide-y divide-[var(--workspace-line)]">
          {resources.data.map((resource) => (
            <li key={resource.id} className="py-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-medium text-[var(--workspace-ink)]">{resource.name}</span>
                  <span className="ml-2 text-sm text-[var(--workspace-muted)]">× {resource.quantity}</span>
                </div>
                <Button
                  variant="secondary"
                  disabled={busy}
                  aria-label={t('business.resources.remove').replace('{name}', resource.name)}
                  onClick={() => remove(resource)}
                >
                  {t('common.delete')}
                </Button>
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--workspace-muted)]">
                {serviceList.map((service) => (
                  <label key={service.id} className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      disabled={busy}
                      checked={resource.service_ids.includes(service.id)}
                      aria-label={`${resource.name}: ${service.name}`}
                      onChange={() => void link(resource, service.id)}
                    />
                    {service.name}
                  </label>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="resource-name" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('business.resources.name')}
          </label>
          <Input id="resource-name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="resource-quantity" className="text-sm font-medium text-[var(--workspace-ink)]">
            {t('business.resources.quantity')}
          </label>
          <Input id="resource-quantity" type="number" min={1} max={100} value={quantity}
            onChange={(e) => setQuantity(e.target.value)} />
        </div>
        {serviceList.length > 0 && (
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium text-[var(--workspace-ink)]">{t('business.resources.services')}</legend>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--workspace-ink)]">
              {serviceList.map((service) => (
                <label key={service.id} className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={picked.includes(service.id)}
                    aria-label={`${t('business.resources.newResource')}: ${service.name}`}
                    onChange={() => setPicked((ids) => toggled(ids, service.id))}
                  />
                  {service.name}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>
      <div className="mt-3">
        <Button disabled={busy || !ready} onClick={add}>{t('business.resources.add')}</Button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
