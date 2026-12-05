import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import SharedClientsCard from '../components/business/SharedClientsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

let sharing: boolean
let salons: Schema<'OwnedSalonOut'>[]
const anna: Schema<'SharedClientOut'> = {
  id: 7, full_name: 'Anna Shared', contact_phone: '+420777123456', contact_email: null, salon_name: 'Chain Centre',
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  sharing = false
  salons = [{ id: 1, name: 'Chain Centre', active: false }, { id: 2, name: 'Chain North', active: true }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/mine') return { data: salons }
    if (url === '/businesses/me') return { data: { id: 2, name: 'Chain North', share_clients: sharing } }
    if (url === '/businesses/me/shared-clients') return { data: [anna] }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.put).mockImplementation(async (_url, body) => {
    sharing = Boolean((body as { share_clients: boolean }).share_clients)
    return { data: { id: 2, share_clients: sharing } }
  })
})

it('turns sharing on for this salon', async () => {
  renderWithProviders(<SharedClientsCard />)
  await userEvent.click(await screen.findByRole('switch', { name: 'Share client cards with my other salons' }))
  expect(api.put).toHaveBeenCalledWith('/businesses/2', { share_clients: true })
})

it('finds a client of another salon and brings them here', async () => {
  sharing = true
  vi.mocked(api.post).mockResolvedValue({ data: null })
  renderWithProviders(<SharedClientsCard />)
  await userEvent.type(await screen.findByLabelText('Find a client of your other salons'), 'Anna')
  expect(await screen.findByText('Anna Shared')).toBeInTheDocument()
  expect(screen.getByText(/Chain Centre/)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Bring here' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/shared-clients/7')
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Anna Shared is now a client here'))
})

it('stays hidden for an owner with one salon', async () => {
  salons = [{ id: 2, name: 'Chain North', active: true }]
  const { container } = renderWithProviders(<SharedClientsCard />)
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/mine'))
  expect(container).toBeEmptyDOMElement()
})
