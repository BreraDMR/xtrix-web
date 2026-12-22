import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import ClientPrivacy from '../components/clients/ClientPrivacy'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

// R15: the client asks for their data or to be forgotten; the owner does it from the card.
beforeEach(() => {
  vi.clearAllMocks(); resetStores()
  URL.createObjectURL = vi.fn(() => 'blob:x')
  URL.revokeObjectURL = vi.fn()
})

it('the owner downloads the client data as a zip', async () => {
  signIn({ id: 1, role: 'business_owner', business_id: 4 })
  vi.mocked(api.get).mockResolvedValue({ data: new Blob(['zip']) })
  renderWithProviders(<ClientPrivacy clientId={7} clientName="Eva Nova" onErased={vi.fn()} />)
  await userEvent.click(screen.getByRole('button', { name: 'Download client data' }))
  expect(api.get).toHaveBeenCalledWith('/clients/7/personal-data', { responseType: 'blob' })
})

it('erasing asks for the name first', async () => {
  signIn({ id: 1, role: 'business_owner', business_id: 4 })
  const onErased = vi.fn()
  vi.mocked(api.post).mockResolvedValue({ data: { client_id: 7, anonymised: true, files_removed: 2 } })
  renderWithProviders(<ClientPrivacy clientId={7} clientName="Eva Nova" onErased={onErased} />)
  await userEvent.click(screen.getByRole('button', { name: 'Erase client' }))
  const confirm = screen.getByRole('button', { name: 'Erase for good' })
  expect(confirm).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Type the client’s name'), 'eva nova')
  await userEvent.click(confirm)
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/clients/7/erase', { confirm_name: 'eva nova' }))
  expect(onErased).toHaveBeenCalled()
})

it('staff do not see it', () => {
  signIn({ id: 3, role: 'employee', employer_id: 1, business_id: 4 })
  renderWithProviders(<ClientPrivacy clientId={7} clientName="Eva Nova" onErased={vi.fn()} />)
  expect(screen.queryByRole('button', { name: 'Erase client' })).not.toBeInTheDocument()
})
