import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import MessagingCatalog from '../components/subscription/MessagingCatalog'
import { useLocaleStore } from '../store/localeStore'
import { messageRoutes, messagingCatalog, smsLedger, smsState } from '../test/messaging'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn() } }))

function show({ list = messageRoutes(), sms = smsState, settings = { is_enabled: true, provider_ready: true } }: { list?: unknown; sms?: unknown; settings?: unknown } = {}) {
  const answers = routes({
    '/offers/messaging': messagingCatalog, '/businesses/me/message-routes': list, '/businesses/me/sms': sms,
    '/businesses/me/notification-settings': settings, '/businesses/me/sms/ledger': smsLedger, '/businesses/me': { id: 1, timezone: 'Europe/Prague' },
  })
  vi.mocked(api.get).mockImplementation(((url: string, config: never) => {
    const failure = { '/businesses/me/message-routes': list, '/businesses/me/sms': sms }[url]
    return failure instanceof Error ? Promise.reject(failure) : answers(url, config)
  }) as typeof api.get)
  return renderWithProviders(<MessagingCatalog />)
}
const picker = (kind: RegExp) => screen.findByRole('combobox', { name: kind })
const save = () => screen.getByRole('button', { name: 'Save' })
const label = (select: HTMLElement, value: string) =>
  within(select).getAllByRole<HTMLOptionElement>('option').find((option) => option.value === value)!

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
})

describe('choosing how each message is sent', () => {
  it('has a dropdown for every message that can change and plain text for the rest', async () => {
    show()
    const reminder = await picker(/Visit reminder/)
    expect(reminder).toHaveValue('sms_backup')
    expect(within(reminder).getAllByRole('option')).toHaveLength(6)
    expect(label(reminder, 'free')).toHaveTextContent('Email and Telegram')
    expect(label(reminder, 'sms_backup')).toHaveTextContent('Email and Telegram, SMS if not delivered')
    expect(label(reminder, 'off')).toHaveTextContent('Don’t send')
    expect(within(await picker(/Free slot/)).getAllByRole('option')).toHaveLength(3)

    const campaign = screen.getByRole('row', { name: /Campaign/ })
    expect(within(campaign).queryByRole('combobox')).not.toBeInTheDocument()
    expect(within(campaign).getByText('Email, Telegram')).toBeInTheDocument()
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it('sets SMS for all messages at once: never, when not delivered, always', async () => {
    const data = messageRoutes({ whatsapp: null })
    data.items.find((item) => item.kind === 'booking_created')!.route = 'whatsapp'
    vi.mocked(api.put).mockResolvedValue({ data })
    show({ list: data })
    const reminder = await picker(/Visit reminder/)
    const slot = await picker(/Free slot/)
    const all = screen.getByRole('combobox', { name: 'SMS to clients' })
    expect(all).toHaveDisplayValue('If email and Telegram did not get through')

    await userEvent.selectOptions(all, 'Always, right away')
    expect(reminder).toHaveValue('sms')
    expect(slot).toHaveValue('sms')
    // another channel the owner picked is not touched
    expect(await picker(/Booking confirmation/)).toHaveValue('whatsapp')

    await userEvent.selectOptions(reminder, 'sms_backup')
    expect(all).toHaveDisplayValue('Different for each message')

    await userEvent.selectOptions(all, 'Never')
    expect(reminder).toHaveValue('free')
    expect(slot).toHaveValue('free')
    await userEvent.click(save())
    expect(api.put).toHaveBeenCalledWith('/businesses/me/message-routes', { routes: { booking_reminder: 'free' } })
  })

  it.each([
    [{ is_enabled: false, provider_ready: true }, true],
    [{ is_enabled: true, provider_ready: true }, false],
  ])('says when the salon has its messages switched off: %o', async (settings, warned) => {
    show({ settings })
    await picker(/Visit reminder/)
    if (!warned) {
      await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/notification-settings', expect.anything()))
      expect(screen.queryByRole('link', { name: 'Turn notifications on' })).not.toBeInTheDocument()
      return
    }
    expect(await screen.findByRole('link', { name: 'Turn notifications on' })).toHaveAttribute('href', '/app/notifications')
    expect(screen.getByText(/nothing from this table is sent/)).toBeInTheDocument()
  })

  it('saves only what changed and says so', async () => {
    let answer: (value: unknown) => void = () => {}
    vi.mocked(api.put).mockImplementation(() => new Promise((resolve) => { answer = resolve }))
    show()
    await userEvent.selectOptions(await picker(/Visit reminder/), 'sms')
    await userEvent.click(save())
    expect(api.put).toHaveBeenCalledWith('/businesses/me/message-routes', { routes: { booking_reminder: 'sms' } })
    expect(screen.getByRole('button', { name: 'Saving...' })).toBeDisabled()

    const saved = messageRoutes()
    saved.items.find((item) => item.kind === 'booking_reminder')!.route = 'sms'
    answer({ data: saved })
    expect(await screen.findByText('Saved')).toBeInTheDocument()
    expect(await picker(/Visit reminder/)).toHaveValue('sms')
    expect(save()).toBeDisabled()
  })

  it.each([
    [409, 'Connect and verify a WhatsApp account first'],
    [422, 'This route does not exist'],
  ])('shows why the server refused with %s and keeps the choice', async (status, message) => {
    vi.mocked(api.put).mockRejectedValue(apiError(status, message))
    show()
    await userEvent.selectOptions(await picker(/Booking confirmation/), 'off')
    await userEvent.click(save())
    expect(await screen.findByRole('alert')).toHaveTextContent(message)
    expect(await picker(/Booking confirmation/)).toHaveValue('off')
    expect(save()).toBeEnabled()
  })

  it('lets the salon pick SMS with nothing left and points at the packs', async () => {
    show({ list: messageRoutes({ sms: 'sms_no_credit' }), sms: { ...smsState, parts_left: 0 } })
    const created = await picker(/Booking confirmation/)
    expect(label(created, 'sms')).toBeEnabled()
    expect(label(created, 'sms')).toHaveTextContent('SMS right away (no SMS left)')
    await userEvent.selectOptions(created, 'sms')
    expect(created).toHaveValue('sms')
    expect(screen.getByRole('link', { name: 'Buy a pack' })).toHaveAttribute('href', '#sms-packs')
    expect(document.getElementById('sms-packs')).not.toBeNull()
  })

  it('says when SMS are not switched on yet', async () => {
    show({ list: messageRoutes({ sms: 'sms_delivery_off' }) })
    expect(label(await picker(/Visit reminder/), 'sms')).toHaveTextContent('SMS right away (SMS not switched on yet)')
    expect(screen.getByText(/Sending SMS is not switched on yet/)).toBeInTheDocument()
  })

  it('explains WhatsApp without an account and one that does not send yet', async () => {
    const { unmount } = show()
    const reminder = await picker(/Visit reminder/)
    expect(label(reminder, 'whatsapp')).toBeDisabled()
    expect(label(reminder, 'whatsapp')).toHaveTextContent('WhatsApp right away (WhatsApp not connected)')
    expect(screen.getByRole('link', { name: 'Connect WhatsApp' })).toHaveAttribute('href', '/app/business')
    unmount()

    show({ list: messageRoutes({ whatsapp: 'closed' }) })
    const open = await picker(/Visit reminder/)
    expect(label(open, 'whatsapp')).toBeEnabled()
    expect(label(open, 'whatsapp')).toHaveTextContent('WhatsApp right away (not available yet)')
  })
})

describe('the forecast', () => {
  it('follows the choice before it is saved', async () => {
    show()
    const forecast = await screen.findByRole('status', { name: 'Forecast' })
    // the reminder goes by SMS only to the 20 clients nothing else reaches
    expect(forecast).toHaveTextContent('About 20 SMS a month')
    expect(forecast).toHaveTextContent('240 SMS will last about 12 months')

    await userEvent.selectOptions(await picker(/Visit reminder/), 'sms')
    expect(forecast).toHaveTextContent('About 100 SMS a month')
    expect(forecast).toHaveTextContent('240 SMS will last about 2 months')

    await userEvent.selectOptions(await picker(/Booking confirmation/), 'sms_backup')
    expect(forecast).toHaveTextContent('About 115 SMS a month')

    await userEvent.selectOptions(await picker(/Visit reminder/), 'off')
    await userEvent.selectOptions(await picker(/Booking confirmation/), 'free')
    expect(forecast).toHaveTextContent('No SMS needed')
    expect(api.put).not.toHaveBeenCalled()
    expect(screen.getByText(/estimate from the visits of the last 30 days.*long text may cost two SMS/i)).toBeInTheDocument()
  })

  it('promises nothing about a balance that is empty or not used', async () => {
    const { unmount } = show({ sms: { ...smsState, parts_left: 0 } })
    expect(await screen.findByRole('status', { name: 'Forecast' })).not.toHaveTextContent('will last')
    unmount()
    show({ sms: { ...smsState, own_account: true } })
    expect(await screen.findByRole('status', { name: 'Forecast' })).not.toHaveTextContent('will last')
  })
})

describe('people who cannot change it', () => {
  const readOnly = async () => {
    const reminder = await screen.findByRole('row', { name: /Visit reminder/ })
    expect(within(reminder).getByText('Email, Telegram, WhatsApp, SMS')).toBeInTheDocument()
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  }

  it('shows staff the plain catalog', async () => {
    signIn({ id: 3, role: 'employee', employer_id: 2 })
    show({ list: apiError(403, 'Not allowed'), sms: apiError(403, 'Not allowed') })
    await readOnly()
  })

  it('shows the plain catalog when the server says 403 to an owner', async () => {
    show({ list: apiError(403, 'Not allowed'), sms: apiError(403, 'Not allowed') })
    await readOnly()
  })

  it('shows a guest the plain catalog', async () => {
    resetStores()
    show({ list: apiError(401, 'Not signed in'), sms: apiError(401, 'Not signed in') })
    await readOnly()
    expect(vi.mocked(api.get).mock.calls.map(([url]) => url)).toEqual(['/offers/messaging'])
  })

  it('says the choice did not load instead of passing the catalog off as it', async () => {
    show({ list: apiError(500, 'Boom') })
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })
})

it.each([
  ['ru', /Напоминание о визите/, 'Почта и Telegram, SMS если не дошло', 'Сразу SMS', 'Не отправлять'],
  ['cs', /Připomínka návštěvy/, 'E-mail a Telegram, SMS když nedorazí', 'Rovnou SMS', 'Neposílat'],
] as const)('speaks %s', async (locale, kind, backup, sms, off) => {
  useLocaleStore.setState({ locale })
  show()
  const reminder = await picker(kind)
  expect(label(reminder, 'sms_backup')).toHaveTextContent(backup)
  expect(label(reminder, 'sms')).toHaveTextContent(sms)
  expect(label(reminder, 'off')).toHaveTextContent(off)
  await waitFor(() => expect(document.body.textContent).not.toMatch(/parts|част[ьией]+ SMS/i))
})
