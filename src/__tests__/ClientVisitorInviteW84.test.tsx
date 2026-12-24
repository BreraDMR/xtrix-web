import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import ClientVisitorInvite from '../components/clients/ClientVisitorInvite'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const issued = { token: 'tok_ABC-123', expires_at: '2030-05-06T10:30:00Z' }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner' })
})
afterEach(() => vi.restoreAllMocks())

it('makes a one-time link for the client email and copies it', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: issued })
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
  renderWithProviders(<ClientVisitorInvite clientId={9} email="jana@example.com" />)

  expect(screen.getByLabelText('Client email')).toHaveValue('jana@example.com')
  await user.click(screen.getByRole('button', { name: 'Create an invitation link' }))
  expect(api.post).toHaveBeenCalledWith('/clients/9/visitor-invitations', { email: 'jana@example.com' })

  const link = `${window.location.origin}/visitor/claim#invite=tok_ABC-123`
  expect(await screen.findByLabelText('Invitation link')).toHaveValue(link)
  // the link works for 30 minutes and only for that email; we send nothing ourselves
  expect(screen.getByText(/jana@example\.com/, { selector: 'p' })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Copy' }))
  expect(writeText).toHaveBeenCalledWith(link)
  expect(await screen.findByText('Copied')).toBeInTheDocument()
})

it('asks for an email when the client has none', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: issued })
  renderWithProviders(<ClientVisitorInvite clientId={9} email={null} />)
  const create = screen.getByRole('button', { name: 'Create an invitation link' })
  expect(create).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Client email'), 'not-an-email')
  expect(create).toBeDisabled()
  await userEvent.clear(screen.getByLabelText('Client email'))
  await userEvent.type(screen.getByLabelText('Client email'), ' Eva@Example.com ')
  await userEvent.click(create)
  expect(api.post).toHaveBeenCalledWith('/clients/9/visitor-invitations', { email: 'Eva@Example.com' })
})

it('shows the api refusal', async () => {
  vi.mocked(api.post).mockRejectedValue({ isAxiosError: true, response: { status: 403, data: { error: {
    message: 'You do not have permission to perform this action.', status_code: 403 } } } })
  renderWithProviders(<ClientVisitorInvite clientId={9} email="jana@example.com" />)
  await userEvent.click(screen.getByRole('button', { name: 'Create an invitation link' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('You do not have permission to perform this action.')
  expect(screen.queryByLabelText('Invitation link')).not.toBeInTheDocument()
})

it('starts over when the email changes', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: issued })
  renderWithProviders(<ClientVisitorInvite clientId={9} email="jana@example.com" />)
  await userEvent.click(screen.getByRole('button', { name: 'Create an invitation link' }))
  expect(await screen.findByLabelText('Invitation link')).toBeInTheDocument()
  await userEvent.type(screen.getByLabelText('Client email'), 'x')
  expect(screen.queryByLabelText('Invitation link')).not.toBeInTheDocument()
})
