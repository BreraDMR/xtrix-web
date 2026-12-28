import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'

import api from '../api/client'
import type { Schema } from '../api/types'

export type MessageRoutes = Schema<'MessageRoutesOut'>
export type SmsState = Schema<'SmsStateOut'>

export const MESSAGE_ROUTES_KEY = ['message-routes']
const SMS_KEY = ['salon-sms']
export const SMS_LEDGER_KEY = ['salon-sms-ledger']

// Which part of the subscription page is open lives in the address: the salon page links straight to messaging,
// and Stripe sends the owner back with ?sms=success or ?sms=canceled.
export function useSubscriptionTab() {
  const [params, setParams] = useSearchParams()
  const tab = params.has('sms') ? 'messaging' : params.get('tab') ?? ''
  const setTab = (next: string) => setParams((current) => {
    const changed = new URLSearchParams(current)
    changed.delete('sms')
    changed.set('tab', next)
    return changed
  }, { replace: true })
  return { tab, setTab }
}

export function useMessageRoutes(enabled: boolean) {
  return useQuery<MessageRoutes>({
    queryKey: MESSAGE_ROUTES_KEY,
    queryFn: async () => (await api.get<MessageRoutes>('/businesses/me/message-routes')).data,
    enabled,
    retry: false,
  })
}

const BEFORE = 'sms_before_payment'
const POLL_MS = 5000
const WAIT_MS = 75_000

// remembered for the way back from Stripe, to tell when the new SMS are there
export function rememberBalance(left: number) {
  try { sessionStorage.setItem(BEFORE, String(left)) } catch { /* private windows may refuse storage */ }
}

function balanceBefore(): number | null {
  try {
    const saved = sessionStorage.getItem(BEFORE)
    return saved === null ? null : Number(saved)
  } catch {
    return null
  }
}

export type SmsPayment = 'paid' | 'arrived' | 'late' | 'canceled' | null

/** The balance, and after a payment a limited number of extra looks at it: the SMS come with Stripe's webhook. */
export function useSalonSms(enabled: boolean) {
  const queryClient = useQueryClient()
  const [params] = useSearchParams()
  const { setTab } = useSubscriptionTab()
  // read once: the address is cleaned right away, so that a reload doesn't repeat the message
  const [result] = useState(() => params.get('sms'))
  const [before] = useState(balanceBefore)
  const paid = result === 'success'
  const [until] = useState(() => Date.now() + WAIT_MS)
  const [waitedEnough, setWaitedEnough] = useState(false)
  const arrived = (left?: number) => paid && before !== null && left !== undefined && left > before

  const sms = useQuery<SmsState>({
    queryKey: SMS_KEY,
    queryFn: async () => (await api.get<SmsState>('/businesses/me/sms')).data,
    enabled,
    retry: false,
    refetchInterval: ({ state }) => paid && Date.now() < until && !arrived(state.data?.parts_left) ? POLL_MS : false,
  })
  const here = arrived(sms.data?.parts_left)

  useEffect(() => {
    if (!result) return
    try { sessionStorage.removeItem(BEFORE) } catch { /* nothing was stored then */ }
    setTab('messaging')
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on the way back
  }, [])

  useEffect(() => {
    if (!paid) return
    const timer = setTimeout(() => setWaitedEnough(true), WAIT_MS)
    return () => clearTimeout(timer)
  }, [paid])

  useEffect(() => {
    if (!here) return
    // SMS routes work again, and the purchase is in the history
    void queryClient.invalidateQueries({ queryKey: MESSAGE_ROUTES_KEY })
    void queryClient.invalidateQueries({ queryKey: SMS_LEDGER_KEY })
  }, [here, queryClient])

  const payment: SmsPayment = result === 'canceled' ? 'canceled'
    : !paid ? null : here ? 'arrived' : waitedEnough && before !== null ? 'late' : 'paid'
  return { sms, payment }
}
