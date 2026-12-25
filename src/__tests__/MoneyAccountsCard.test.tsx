import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import MoneyAccountsCard from '../components/finance/MoneyAccountsCard'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const cash = { id: 1, name: 'Cash desk', kind: 'cash', currency: 'CZK', payment_methods: ['cash'], opening_balance: '1000',
  opening_date: '2030-05-01', balance: '1380.00', archived: false }
const bank = { id: 2, name: 'Bank', kind: 'bank', currency: 'CZK', payment_methods: ['transfer'], opening_balance: '0',
  opening_date: '2030-05-01', balance: '0.00', archived: false }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/accounts') return { data: [cash, bank] }
    if (url === '/businesses/me/accounts/1/statement') return { data: { opening_balance: '1000', closing_balance: '1380',
      lines: [{ kind: 'visit', ref_id: 5, date: '2030-05-03T10:00:00Z', amount: '500', balance: '1500' },
              { kind: 'tip', ref_id: 5, date: '2030-05-03T10:00:00Z', amount: '50', balance: '1550' },
              { kind: 'expense', ref_id: 6, date: '2030-05-04T10:00:00Z', amount: '-120', balance: '1380' },
              { kind: 'sale', ref_id: 9, date: '2030-05-05T10:00:00Z', amount: '250', balance: '1630' }] } }
    throw new Error(`unexpected ${url}`)
  })
})

function row(name: string) {
  return screen.getByText(name).closest('li') as HTMLElement
}

it('lists the accounts with their balance', async () => {
  renderWithProviders(<MoneyAccountsCard />)
  expect(await screen.findByText('Cash desk')).toBeInTheDocument()
  expect(within(row('Cash desk')).getByText(/1[\s ,.]?380/)).toBeInTheDocument()
})

it('opens an account for chosen payment methods', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  renderWithProviders(<MoneyAccountsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'New account' }))
  await userEvent.type(screen.getByLabelText('Account name'), 'Terminal')
  await userEvent.selectOptions(screen.getByLabelText('Kind'), 'card')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Card' }))
  await userEvent.clear(screen.getByLabelText('Opening balance'))
  await userEvent.type(screen.getByLabelText('Opening balance'), '250')
  await userEvent.click(screen.getByRole('button', { name: 'Open account' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/accounts', expect.objectContaining({
    name: 'Terminal', kind: 'card', payment_methods: ['card'], opening_balance: '250' })))
})

it('moves money between accounts and shows why it can not', async () => {
  vi.mocked(api.post).mockRejectedValueOnce(apiError(422, 'Same currency only')).mockResolvedValue({ data: [] })
  renderWithProviders(<MoneyAccountsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Transfer' }))
  await userEvent.selectOptions(screen.getByLabelText('From'), '1')
  await userEvent.selectOptions(screen.getByLabelText('To'), '2')
  await userEvent.type(screen.getByLabelText('Amount'), '400')
  await userEvent.click(screen.getByRole('button', { name: 'Move money' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Same currency only')
  await userEvent.click(screen.getByRole('button', { name: 'Move money' }))
  await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/businesses/me/accounts/transfers',
    expect.objectContaining({ from_account_id: 1, to_account_id: 2, amount: '400' })))
})

it('records a manual entry with a reason and shows the statement', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: cash })
  renderWithProviders(<MoneyAccountsCard />)
  await userEvent.click(within(await screen.findByText('Cash desk').then((el) => el.closest('li') as HTMLElement)).getByRole('button', { name: 'Statement' }))
  expect(await screen.findByText('Visit #5')).toBeInTheDocument()
  expect(screen.getByText('Tip for visit #5')).toBeInTheDocument()
  expect(screen.getByText('Expense #6')).toBeInTheDocument()
  expect(screen.getByText('Product sale #9')).toBeInTheDocument()
  await userEvent.click(within(row('Cash desk')).getByRole('button', { name: 'Correction' }))
  await userEvent.type(screen.getByLabelText('Amount (− for outgoing)'), '-50')
  await userEvent.type(screen.getByLabelText('Reason'), 'Shortage')
  await userEvent.click(screen.getByRole('button', { name: 'Record' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/accounts/1/entries',
    { amount: '-50', reason: 'Shortage' }))
})

it('imports a bank statement: shows what matched and adds only the new lines', async () => {
  const preview = { format: 'csv', matched: 1, new: 1, duplicates: 1, created: 0, lines: [
    { date: '2030-05-03', amount: '500', note: 'Haircut', external_ref: 'A-1', status: 'matched', match_kind: 'visit', match_ref_id: 5 },
    { date: '2030-05-04', amount: '-35.90', note: 'Bank fee', external_ref: 'A-2', status: 'new' },
    { date: '2030-05-05', amount: '100', note: 'Old one', external_ref: 'A-0', status: 'duplicate' },
  ] }
  vi.mocked(api.post).mockResolvedValueOnce({ data: preview }).mockResolvedValueOnce({ data: { ...preview, created: 1 } })
  renderWithProviders(<MoneyAccountsCard />)
  await userEvent.click(within(await screen.findByText('Bank').then((el) => el.closest('li') as HTMLElement))
    .getByRole('button', { name: 'Import statement' }))
  const file = new File(['date;amount\n'], 'vypis.csv', { type: 'text/csv' })
  await userEvent.upload(screen.getByLabelText('Statement file (CSV or ABO/GPC)'), file)
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/accounts/2/import', expect.any(FormData),
    expect.objectContaining({ params: { apply: false } })))
  expect(await screen.findByText('Matches visit #5')).toBeInTheDocument()
  expect(screen.getByText('New')).toBeInTheDocument()
  expect(screen.getByText('Already imported')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Add 1 new line(s)' }))
  await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/businesses/me/accounts/2/import', expect.any(FormData),
    expect.objectContaining({ params: { apply: true } })))
})

// XT-1168: the balance counts from the opening date; the form says so and lets the owner choose it
it('opens an account counted from a chosen date and says what the date means', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  renderWithProviders(<MoneyAccountsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'New account' }))
  await userEvent.type(screen.getByLabelText('Account name'), 'Terminal')
  const date = screen.getByLabelText('Count from')
  expect(date).toHaveValue(new Date().toLocaleDateString('sv-SE'))
  expect(screen.getByText(/Payments and expenses before this date are not counted/)).toBeInTheDocument()
  await userEvent.clear(date)
  await userEvent.type(date, '2026-12-01')
  await userEvent.click(screen.getByRole('button', { name: 'Open account' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/accounts', expect.objectContaining({
    name: 'Terminal', opening_date: '2026-12-01' })))
})

it('shows since when each account counts', async () => {
  renderWithProviders(<MoneyAccountsCard />)
  expect(await screen.findByText('Cash desk')).toBeInTheDocument()
  expect(within(row('Cash desk')).getByText(/since 1 May 2030/i)).toBeInTheDocument()
})
