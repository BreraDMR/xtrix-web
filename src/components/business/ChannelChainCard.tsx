import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Select from '../../ui/Select'

type Chain = Schema<'ChannelChainOut'>
const KEY = ['channel-chain']
const name = (channel: string) => `channels.channel.${channel}` as TranslationKey

// every order the salon's verified chain channels allow: each one alone, and both either way round
function orders(available: string[]): string[][] {
  const single = available.map((channel) => [channel])
  return available.length === 2 ? [available, [...available].reverse(), ...single] : single
}

// C4: a visit message that reached nobody by e-mail or the salon's bot goes on to its own WhatsApp / SMS
export default function ChannelChainCard() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const chain = useQuery<Chain>({
    queryKey: KEY,
    queryFn: async () => (await api.get<Chain>('/businesses/me/channel-chain')).data,
    retry: false,
  })
  const [enabled, setEnabled] = useState(false)
  const [order, setOrder] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!chain.data) return
    setEnabled(chain.data.enabled)
    const kept = chain.data.channels.filter((channel) => chain.data.available.includes(channel))
    setOrder((kept.length ? kept : orders(chain.data.available)[0] ?? []).join(','))
  }, [chain.data])

  if (!chain.data) return null
  const choices = orders(chain.data.available)

  const save = async () => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const { data } = await api.put<Chain>('/businesses/me/channel-chain',
        { enabled, channels: order ? order.split(',') : [] })
      queryClient.setQueryData(KEY, data)
      setNotice(t('channelChain.saved'))
    } catch (err) {
      setError(apiErrorMessage(err, t('channelChain.saveFailed')))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-1 text-[15px] font-semibold tracking-tight text-[var(--workspace-ink)]">{t('channelChain.title')}</h2>
      <p className="mb-4 max-w-2xl text-sm text-[var(--workspace-muted)]">{t('channelChain.hint')}</p>
      {!chain.data.delivery_enabled && (
        <p className="mb-3 text-sm text-[var(--tint-red-ink)]">{t('channelChain.notYet')}</p>
      )}
      {choices.length === 0 ? (
        <p className="text-sm text-[var(--workspace-muted)]">{t('channelChain.noAccounts')}</p>
      ) : (
        <div className="grid max-w-xl gap-3">
          <label className="flex items-center gap-2 text-sm text-[var(--workspace-ink)]">
            <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />
            {t('channelChain.enabled')}
          </label>
          <div className="grid gap-1">
            <label htmlFor="channel-chain-order" className="text-sm font-medium text-[var(--workspace-ink)]">
              {t('channelChain.order')}
            </label>
            <Select id="channel-chain-order" value={order} onChange={(event) => setOrder(event.target.value)}>
              {choices.map((channels) => (
                <option key={channels.join(',')} value={channels.join(',')}>
                  {channels.map((channel) => t(name(channel), channel)).join(' → ')}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Button disabled={busy} onClick={save}>{t('channelChain.save')}</Button>
          </div>
        </div>
      )}
      {notice && <p role="status" className="mt-3 text-sm text-[var(--workspace-muted)]">{notice}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}
