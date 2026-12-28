import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import api from '../api/client'
import type { Schema } from '../api/types'
import Subscription from '../pages/Subscription'
import { messageRoutes, messagingCatalog, smsLedger, smsState } from '../test/messaging'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'
import Where from '../test/Where'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const assign = vi.fn()
let sms: Schema<'SmsStateOut'>
let ledger: Schema<'PaginatedResponse_SmsLedgerOut_'>

const access = (pilot_mode: boolean) => ({ crm_mode: 'full', trial_end: null, read_only_until: null, can_export: true,
  can_use_ai: true, can_manage_billing: true, checkout_available: !pilot_mode, pilot_mode, reason: null })

function open(address = '/app/subscription?tab=messaging', { pilot = false } = {}) {
  vi.mocked(api.get).mockImplementation(((url: string, config: never) => routes({
    '/offers/messaging': messagingCatalog, '/businesses/me/message-routes': messageRoutes(), '/businesses/me/sms': sms,
    '/businesses/me/sms/ledger': ledger, '/businesses/me': { id: 1, timezone: 'Europe/Prague' },
    '/subscriptions/access': access(pilot), '/subscriptions/me': null, '/subscriptions/history': [], '/subscriptions/invoices': [],
    '/subscriptions/trial/status': { is_trial: false, has_access: true }, '/subscriptions/plans?active_only=true': [],
  })(url, config)) as typeof api.get)
  return renderWithProviders(<MemoryRouter initialEntries={[address]}><Subscription /><Where /></MemoryRouter>, { router: false })
}
const buy = (count: string) => screen.findByRole('button', { name: `Buy ${count} SMS` })
const calls = (url: string) => vi.mocked(api.get).mock.calls.filter(([called]) => called === url).length
const key = (call: number) => (vi.mocked(api.post).mock.calls[call][1] as Schema<'SmsCheckoutIn'>).client_request_id

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); sessionStorage.clear()
  signIn({ id: 2, role: 'business_owner', business_id: 1 })
  sms = smsState
  ledger = smsLedger
  vi.stubGlobal('location', { ...window.location, assign })
})
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })

describe('the balance', () => {
  it.each([true, false])('is on the messaging tab, pilot mode: %s', async (pilot) => {
    open('/app/subscription', { pilot })
    await userEvent.selectOptions(await screen.findByRole('combobox', { name: pilot ? 'Choose a product' : 'Section' }), 'messaging')
    expect(await screen.findByText('SMS left')).toBeInTheDocument()
    expect(screen.getByText('240')).toBeInTheDocument()
    expect(screen.getByText('64')).toBeInTheDocument()
    expect(screen.getByText(/SMS never expire/)).toBeInTheDocument()
  })

  it('warns when little is left and when nothing is', async () => {
    sms = { ...smsState, parts_left: 90, low: true }
    const { unmount } = open()
    expect(await screen.findByText(/SMS are running low/)).toBeInTheDocument()
    unmount()
    sms = { ...smsState, parts_left: 0, low: true }
    open()
    expect(await screen.findByText(/You have run out of SMS/)).toBeInTheDocument()
    expect(screen.queryByText(/running low/)).not.toBeInTheDocument()
  })

  it('does not scare a salon that never bought any', async () => {
    sms = { ...smsState, parts_left: 0, full_level: 0, spent_30d: 0 }
    open()
    expect(await screen.findByText(/no SMS yet/)).toBeInTheDocument()
    expect(screen.queryByText(/run out/)).not.toBeInTheDocument()
  })

  it('says the balance is not spent when the salon sends through its own account', async () => {
    sms = { ...smsState, parts_left: 0, low: true, own_account: true }
    open()
    expect(await screen.findByText(/own SMS account.*balance here is not spent/)).toBeInTheDocument()
    expect(screen.queryByText(/run out/)).not.toBeInTheDocument()
  })
})

describe('buying a pack', () => {
  it('shows what the server sells with the price of one SMS', async () => {
    sms = { ...smsState, packs: [{ code: 'sms_300', parts: 300, price: '600.00', currency: 'CZK' }, ...smsState.packs.slice(1)] }
    open()
    const pack = (await buy('300')).closest('li')!
    expect(within(pack).getByText(/Kč\s600$/)).toBeInTheDocument()
    expect(within(pack).getByText(/Kč\s2\.00 per SMS/)).toBeInTheDocument()
    expect((await buy('5,000')).closest('ul')!.children).toHaveLength(4)
  })

  it('goes to Stripe once however many times the button is pressed', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { session_id: 'cs_1', url: 'https://checkout.stripe.test/cs_1' } })
    open()
    const button = await buy('1,000')
    await userEvent.dblClick(button)
    await waitFor(() => expect(assign).toHaveBeenCalledWith('https://checkout.stripe.test/cs_1'))
    await userEvent.click(button)
    expect(api.post).toHaveBeenCalledTimes(1)
    expect(api.post).toHaveBeenCalledWith('/businesses/me/sms/checkout',
      { pack: 'sms_1000', client_request_id: expect.stringMatching(/^[A-Za-z0-9_-]{8,64}$/) })
  })

  it('repeats a failed attempt under the same key, another pack gets its own', async () => {
    vi.mocked(api.post).mockRejectedValue(apiError(503, 'Stripe is temporarily unavailable'))
    open()
    await userEvent.click(await buy('1,000'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Online payment is not available right now')
    await userEvent.click(await buy('1,000'))
    await waitFor(() => expect(api.post).toHaveBeenCalledTimes(2))
    await userEvent.click(await buy('300'))
    await waitFor(() => expect(api.post).toHaveBeenCalledTimes(3))
    expect(key(1)).toBe(key(0))
    expect(key(2)).not.toBe(key(0))
  })

  it('takes a new key after the server refused the old one', async () => {
    vi.mocked(api.post).mockRejectedValue(apiError(409, 'This request was already used', { code: 'sms_checkout_request_conflict' }))
    open()
    await userEvent.click(await buy('300'))
    expect(await screen.findByRole('alert')).toHaveTextContent('This request was already used')
    await userEvent.click(await buy('300'))
    await waitFor(() => expect(api.post).toHaveBeenCalledTimes(2))
    expect(key(1)).not.toBe(key(0))
  })

  it('lets the owner buy again when the browser brings the page back from Stripe', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { session_id: 'cs_1', url: 'https://checkout.stripe.test/cs_1' } })
    open()
    await userEvent.click(await buy('300'))
    await waitFor(() => expect(assign).toHaveBeenCalled())
    expect(await buy('300')).toBeDisabled()
    act(() => { window.dispatchEvent(Object.assign(new Event('pageshow'), { persisted: true })) })
    expect(await buy('300')).toBeEnabled()
  })

  it('keeps the prices but not the buttons while packs are not on sale', async () => {
    sms = { ...smsState, checkout_available: false }
    open()
    for (const count of ['300', '1,000', '3,000', '5,000']) expect(await buy(count)).toBeDisabled()
    expect(screen.getByText(/Packs are not on sale yet/)).toBeInTheDocument()
    expect((await buy('300')).getAttribute('aria-describedby')).toBe(screen.getByText(/Packs are not on sale yet/).id)
  })
})

describe('coming back from the payment', () => {
  it('waits for the SMS for a limited time', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    sessionStorage.setItem('sms_before_payment', '240')
    open('/app/subscription?sms=success')
    expect(await screen.findByText('Payment received, the SMS will appear within a minute')).toBeInTheDocument()
    // the address is clean, a reload does not celebrate again
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/app/subscription?tab=messaging'))
    await act(() => vi.advanceTimersByTimeAsync(20_000))
    const early = calls('/businesses/me/sms')
    expect(early).toBeGreaterThan(2)

    await act(() => vi.advanceTimersByTimeAsync(300_000))
    const late = calls('/businesses/me/sms')
    expect(late).toBeLessThan(20)
    expect(screen.getByText(/SMS have not arrived yet/)).toBeInTheDocument()
    await act(() => vi.advanceTimersByTimeAsync(300_000))
    expect(calls('/businesses/me/sms')).toBe(late)
  })

  it('stops asking once the SMS are there', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    sessionStorage.setItem('sms_before_payment', '240')
    open('/app/subscription?sms=success')
    await screen.findByText(/Payment received/)
    sms = { ...smsState, parts_left: 1240, full_level: 1240 }
    await act(() => vi.advanceTimersByTimeAsync(10_000))
    expect(await screen.findByText('Payment received, the SMS are on your balance')).toBeInTheDocument()
    expect(screen.getByText('1,240')).toBeInTheDocument()
    const done = calls('/businesses/me/sms')
    await act(() => vi.advanceTimersByTimeAsync(60_000))
    expect(calls('/businesses/me/sms')).toBe(done)
  })

  it('takes a cancelled payment calmly', async () => {
    open('/app/subscription?sms=canceled', { pilot: true })
    expect(await screen.findByText(/You left the payment page.*Nothing was charged/)).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/app/subscription?tab=messaging'))
  })
})

describe('the history', () => {
  it('names every operation in plain words, in the time of the salon', async () => {
    open()
    const list = await screen.findByRole('list', { name: 'SMS history' })
    const rows = within(list).getAllByRole('listitem').map((row) => row.textContent)
    expect(rows).toHaveLength(5)
    expect(rows[0]).toMatch(/Returned: SMS not delivered.*\+2/)
    expect(rows[1]).toMatch(/SMS sent.*[-−]2/)
    expect(rows[2]).toMatch(/Added by Xtrix.*\+20/)
    expect(rows[3]).toMatch(/Gift from Xtrix.*\+50/)
    // 23:30 UTC on the 24th is already the 25th in Prague
    expect(rows[4]).toMatch(/Pack bought.*Dec 25, 2026.*\+1,000.*Kč\s1,490/)
  })

  it('goes page by page', async () => {
    ledger = { ...smsLedger, total: 25, pages: 3 }
    open()
    await userEvent.click(await screen.findByRole('button', { name: 'Next' }))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/sms/ledger', { params: { page: 2, per_page: 10 } }))
  })
})
