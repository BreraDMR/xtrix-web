import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Loyalty from '../pages/Loyalty'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

async function openProgramForm() {
  renderWithProviders(<Loyalty />)
  await userEvent.click(await screen.findByRole('button', { name: 'Create Program' }))
  // the rate is a required number; a real browser never sends it empty
  fireEvent.change(document.querySelector('input[name="points_per_currency"]')!, { target: { value: '1' } })
  fireEvent.submit(document.querySelector('form')!)
}

describe('loyalty program form errors', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
  })

  it('asks for a business first instead of an english alert', async () => {
    signIn({ id: 1, role: 'business_owner', business_id: null })
    vi.mocked(api.get).mockImplementation(routes({}))
    await openProgramForm()
    expect(await screen.findByRole('alert')).toHaveTextContent('Create your business first')
    expect(api.post).not.toHaveBeenCalled()
  })

  it('shows what the API said when saving fails', async () => {
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({}))
    vi.mocked(api.post).mockRejectedValue(apiError(400, 'Program already exists'))
    await openProgramForm()
    expect(await screen.findByRole('alert')).toHaveTextContent('Program already exists')
    expect(api.post).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ business_id: 1 }))
    expect(vi.mocked(api.get).mock.calls.map((c) => c[0])).not.toContain('/businesses/me')
  })
})

describe('loyalty program limits', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({}))
  })

  it.each([
    ['cashback_percent', '150', 'Must be at most 100'],
    ['max_bonus_payment_percent', '-5', 'Must be at least 0'],
    ['points_per_currency', '-1', 'Must be at least 0'],
    ['points_expiry_days', '0', 'Must be at least 1'],
  ])('stops %s = %s in the form before sending', async (name, value, message) => {
    renderWithProviders(<Loyalty />)
    await userEvent.click(await screen.findByRole('button', { name: 'Create Program' }))
    const form = document.querySelector('form')!
    fireEvent.change(form.querySelector('input[name="points_per_currency"]')!, { target: { value: '1' } })
    fireEvent.change(form.querySelector(`input[name="${name}"]`)!, { target: { value } })
    fireEvent.submit(form)
    expect(await screen.findByRole('alert')).toHaveTextContent(message)
    expect(api.post).not.toHaveBeenCalled()
  })
})

describe('referral cashback', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({}))
    vi.mocked(api.post).mockResolvedValue({ data: {} })
  })

  it('sends the cashback for a brought friend with the program', async () => {
    renderWithProviders(<Loyalty />)
    await userEvent.click(await screen.findByRole('button', { name: 'Create Program' }))
    const form = document.querySelector('form')!
    fireEvent.change(form.querySelector('input[name="points_per_currency"]')!, { target: { value: '1' } })
    fireEvent.change(screen.getByLabelText('Cashback for bringing a friend'), { target: { value: '150' } })
    fireEvent.submit(form)
    await vi.waitFor(() => expect(api.post).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ referral_cashback: 150 })))
  })
})
