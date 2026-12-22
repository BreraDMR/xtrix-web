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
