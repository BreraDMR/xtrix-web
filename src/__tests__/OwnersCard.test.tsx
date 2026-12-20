import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import OwnersCard from '../components/business/OwnersCard'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

type Owner = Schema<'SalonOwnerOut'>
let owners: Owner[]

const boss: Owner = { id: 2, full_name: 'Alex Boss', email: 'boss@example.com', is_super: true, is_me: true }
const partner: Owner = { id: 5, full_name: 'Dana Partner', email: 'dana@example.com', is_super: false, is_me: false }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  owners = [boss, partner]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/owners') return { data: owners }
    throw new Error(`unexpected ${url}`)
  })
})

function row(name: string) {
  return screen.getByText(name).closest('li') as HTMLElement
}

it('lists the owners and marks the main one', async () => {
  renderWithProviders(<OwnersCard />)
  expect(await screen.findByText('Alex Boss')).toBeInTheDocument()
  expect(within(row('Alex Boss')).getByText('Main owner')).toBeInTheDocument()
  expect(within(row('Dana Partner')).getByText('dana@example.com')).toBeInTheDocument()
})

it('lets the main owner add a co-owner by e-mail', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: [boss, partner] })
  renderWithProviders(<OwnersCard />)
  await userEvent.type(await screen.findByLabelText('Owner e-mail'), 'new@example.com')
  await userEvent.click(screen.getByRole('button', { name: 'Add owner' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/owners', { email: 'new@example.com' })
})

it('shows why an e-mail can not be added', async () => {
  vi.mocked(api.post).mockRejectedValue(apiError(404, 'Ask them to sign up first'))
  renderWithProviders(<OwnersCard />)
  await userEvent.type(await screen.findByLabelText('Owner e-mail'), 'nobody@example.com')
  await userEvent.click(screen.getByRole('button', { name: 'Add owner' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Ask them to sign up first')
})

it('removes a co-owner and hands the main role over after a confirmation', async () => {
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true)
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  vi.mocked(api.post).mockResolvedValue({ data: [] })
  renderWithProviders(<OwnersCard />)
  await screen.findByText('Dana Partner')
  await userEvent.click(within(row('Dana Partner')).getByRole('button', { name: 'Make main owner' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/owners/5/super'))
  await userEvent.click(within(row('Dana Partner')).getByRole('button', { name: 'Remove' }))
  await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/businesses/me/owners/5'))
  expect(confirm).toHaveBeenCalledTimes(2)
  // nothing to do with the main owner's own row
  expect(within(row('Alex Boss')).queryByRole('button')).not.toBeInTheDocument()
})

it('shows a co-owner the owners without the controls', async () => {
  owners = [{ ...boss, is_me: false }, { ...partner, is_me: true }]
  renderWithProviders(<OwnersCard />)
  await screen.findByText('Dana Partner')
  expect(screen.queryByLabelText('Owner e-mail')).not.toBeInTheDocument()
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
  expect(screen.getByText(/Only the main owner/)).toBeInTheDocument()
})
