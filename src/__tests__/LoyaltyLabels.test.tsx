import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Loyalty from '../pages/Loyalty'
import api from '../api/client'
import { useLocaleStore } from '../store/localeStore'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

// W20 (found in W11): the promotion form and the transactions tab spoke English in every language.
const program = { id: 1, business_id: 1, is_active: true, points_per_currency: 1, program_type: 'points' }

describe('loyalty labels in the chosen language', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
    useLocaleStore.setState({ locale: 'ru' })
    vi.mocked(api.get).mockImplementation(routes({ '/loyalty/program': program, '/loyalty/promotions': [], '/loyalty/levels': [] }))
  })

  it('names the promotion fields in Russian', async () => {
    renderWithProviders(<Loyalty />)
    await userEvent.click(await screen.findByRole('tab', { name: 'Акции' }))
    await userEvent.click(await screen.findByRole('button', { name: /Добавить акцию/ }))
    expect(await screen.findByLabelText('Описание')).toBeInTheDocument()
    expect(screen.getByLabelText(/^ID клиента/)).toBeInTheDocument()
    expect(screen.getByLabelText(/^ID услуг/)).toBeInTheDocument()
    expect(screen.queryByText(/Description|Client ID|Service IDs/)).toBeNull()
  })

  it('asks for the client in Russian on the transactions tab', async () => {
    renderWithProviders(<Loyalty />)
    await userEvent.click(await screen.findByRole('tab', { name: 'Транзакции' }))
    expect(await screen.findByLabelText('ID клиента')).toBeInTheDocument()
    expect(screen.getByText('Введите ID клиента, чтобы увидеть его операции')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Все' })).toBeInTheDocument()
    expect(screen.queryByText(/Please enter|^All$/)).toBeNull()
  })
})

describe('loyalty analytics and export in the chosen language', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
    useLocaleStore.setState({ locale: 'ru' })
  })

  it('heads the analytics tables in Russian', async () => {
    const answers: Record<string, unknown> = {
      '/loyalty/analytics/statistics': {},
      '/loyalty/analytics/level-distribution': [],
      '/loyalty/analytics/top-clients': { clients: [{ client_id: 3, client_name: 'Jana', points: 10, cashback: 0, cashback_currency: 'CZK' }] },
      '/loyalty/analytics/promotion-effectiveness': { promotions: [{ promotion_id: 1, promotion_name: 'Jaro', usage_count: 2, unique_clients: 2, total_points_awarded: 40 }] },
    }
    vi.mocked(api.get).mockImplementation(((url: string) => {
      const key = Object.keys(answers).find((path) => url.startsWith(path))
      return key ? Promise.resolve({ data: answers[key] }) : Promise.reject(new Error(`no mock for ${url}`))
    }) as never)
    const { default: LoyaltyAnalytics } = await import('../pages/LoyaltyAnalytics')
    renderWithProviders(<LoyaltyAnalytics />)
    expect(await screen.findByRole('heading', { name: 'Лучшие клиенты' })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Отдача от акций' })).toBeInTheDocument()
    for (const name of ['Клиент', 'Акция', 'Применений', 'Клиентов', 'Начислено баллов']) {
      expect(screen.getByRole('columnheader', { name })).toBeInTheDocument()
    }
    expect(screen.queryByText(/Top Clients|Promotion Effectiveness|Usage Count|Unique Clients|Awarded/)).toBeNull()
  })

  it('describes the export formats in Russian', async () => {
    const { default: ExportModal } = await import('../components/ExportModal')
    renderWithProviders(<ExportModal isOpen onClose={() => {}} data={[{ name: 'Gel' }]} columns={[{ key: 'name', label: 'Name' }]} filename="products" />)
    for (const text of ['Документ', 'Таблица', 'Текстовый файл', 'Печать']) expect(screen.getByText(text)).toBeInTheDocument()
    expect(screen.queryByText(/^(Document|Spreadsheet|Text file|Print)$/)).toBeNull()
  })
})
