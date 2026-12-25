import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Finance from '../pages/Finance'
import api from '../api/client'
import { exportData } from '../utils/export'
import { renderWithProviders, resetStores, signIn } from '../test/render'
import { useLocaleStore } from '../store/localeStore'

// XT-1173: payment methods, the payments export and questionnaire ticks in the UI language
vi.mock('../api/client', () => ({ default: { get: vi.fn(), delete: vi.fn() } }))
vi.mock('../components/payments/ServicePayments', () => ({ default: () => <section>Deposit desk</section> }))
vi.mock('../utils/export', async importOriginal => ({
  ...await importOriginal<typeof import('../utils/export')>(), exportData: vi.fn().mockResolvedValue(undefined),
}))

const rent = { id: 1, name: 'Rent', code: 'rent', color: '#be9a72' }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner', business_id: 1 })
  useLocaleStore.setState({ locale: 'ru' })
  vi.mocked(api.get).mockImplementation(url => {
    if (url === '/businesses/me') return Promise.resolve({ data: { id: 1, currency: 'EUR' } })
    if (url === '/expenses/categories') return Promise.resolve({ data: [rent] })
    if (url === '/expenses/reports/profit') return Promise.resolve({ data: { revenue: 100, expenses: 30, profit: 70, profit_margin: 70, expenses_by_category: [] } })
    if (url === '/analytics/payments/statistics') return Promise.resolve({ data: {
      card_payments: { total: 70, count: 2, percentage: 70 }, cash_payments: { total: 30, count: 1, percentage: 30 },
      transfer_payments: { total: 0, count: 0, percentage: 0 }, other_payments: { total: 0, count: 0, percentage: 0 },
      total_payments: 100, total_count: 3 } })
    const items = [{ id: 8, amount: 30, currency: 'EUR', expense_date: '2030-02-10T12:00:00Z', category: rent, payment_method: 'cash', description: 'Monthly lease' }]
    return Promise.resolve({ data: { items, page: 1, per_page: 100, pages: 1, total: 1 } })
  })
})

it('names the payment method of an expense in the UI language', async () => {
  renderWithProviders(<Finance />)
  const ledger = await screen.findByRole('region', { name: 'Список расходов' })
  expect(await within(ledger).findByText('Наличные')).toBeInTheDocument()
  expect(within(ledger).queryByText('cash')).not.toBeInTheDocument()
})

it('exports the payment statistics with translated headers and methods', async () => {
  renderWithProviders(<Finance />)
  const payments = await screen.findByRole('region', { name: 'Объем платежей' })
  await userEvent.click(within(payments).getByRole('button', { name: 'Экспорт' }))
  await userEvent.click(within(screen.getByRole('dialog')).getAllByRole('button', { name: /Экспорт/ }).at(-1)!)
  await waitFor(() => expect(exportData).toHaveBeenCalledOnce())
  const options = vi.mocked(exportData).mock.calls[0][0] as { data: Record<string, unknown>[]; columns: { label: string }[] }
  expect(options.columns.map(c => c.label)).toEqual(['Способ оплаты', 'Сумма', 'Количество', 'Доля'])
  expect(options.data.map(row => row.method)).toEqual(['Карта', 'Наличные', 'Банковский перевод', 'Прочее', 'Итого'])
})

it('says yes and no for questionnaire ticks and the option label for a choice', async () => {
  const { answerText } = await import('../utils/answerText')
  const words = { yes: 'Да', no: 'Нет' }
  expect(answerText({ type: 'boolean' }, true, words)).toBe('Да')
  expect(answerText({ type: 'boolean' }, false, words)).toBe('Нет')
  expect(answerText({ type: 'single_choice', options: [{ value: 'oily', label: 'Жирная' }] }, 'oily', words)).toBe('Жирная')
  expect(answerText({ type: 'signature' }, { strokes: [] }, words)).toBe('')
})
