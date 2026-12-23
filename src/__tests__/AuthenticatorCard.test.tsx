import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import AuthenticatorCard from '../components/settings/AuthenticatorCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

let enabled: boolean
const setup: Schema<'TwoFactorSetup'> = { secret: 'JBSWY3DPEHPK3PXPJBSWY3DP', qr_code: 'data:image/png;base64,AAAA' }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  enabled = false
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/users/2fa/status') return { data: { is_2fa_enabled: enabled } }
    throw new Error(`unexpected ${url}`)
  })
})

it('sets up the app with a QR code and the key, then turns it on with a code', async () => {
  vi.mocked(api.post).mockImplementation(async (url) => {
    if (url === '/users/2fa/setup') return { data: setup }
    if (url === '/users/2fa/enable') { enabled = true; return { data: { is_2fa_enabled: true } } }
    throw new Error(`unexpected ${url}`)
  })
  renderWithProviders(<AuthenticatorCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Set up an authenticator app' }))
  expect(api.post).toHaveBeenCalledWith('/users/2fa/setup')
  expect(await screen.findByRole('img', { name: 'QR code for the authenticator app' })).toHaveAttribute('src', setup.qr_code)
  // the key is shown in groups of four, so it can be typed by hand
  expect(screen.getByText('JBSW Y3DP EHPK 3PXP JBSW Y3DP')).toBeInTheDocument()

  const confirm = screen.getByRole('button', { name: 'Turn on' })
  expect(confirm).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Code from the app'), '12a3 456')
  expect(screen.getByLabelText('Code from the app')).toHaveValue('123456')
  await userEvent.click(confirm)
  expect(api.post).toHaveBeenCalledWith('/users/2fa/enable', { token: '123456' })
  expect(await screen.findByText(/Authenticator app is on/)).toBeInTheDocument()
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
})

it('shows the api error for a wrong code and keeps the form', async () => {
  vi.mocked(api.post).mockImplementation(async (url) => {
    if (url === '/users/2fa/setup') return { data: setup }
    throw { isAxiosError: true, response: { status: 400, data: { error: { message: 'Invalid 2FA code', status_code: 400 } } } }
  })
  renderWithProviders(<AuthenticatorCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Set up an authenticator app' }))
  await userEvent.type(await screen.findByLabelText('Code from the app'), '000000')
  await userEvent.click(screen.getByRole('button', { name: 'Turn on' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Invalid 2FA code')
  expect(screen.getByLabelText('Code from the app')).toBeInTheDocument()
})

it('turns the app off only with a current code', async () => {
  enabled = true
  vi.mocked(api.post).mockImplementation(async (url) => {
    if (url === '/users/2fa/disable') { enabled = false; return { data: { is_2fa_enabled: false } } }
    throw new Error(`unexpected ${url}`)
  })
  renderWithProviders(<AuthenticatorCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Turn off the authenticator app' }))
  expect(api.post).not.toHaveBeenCalled()
  await userEvent.type(screen.getByLabelText('Code from the app'), '654321')
  await userEvent.click(screen.getByRole('button', { name: 'Turn off' }))
  expect(api.post).toHaveBeenCalledWith('/users/2fa/disable', { token: '654321' })
  expect(await screen.findByRole('button', { name: 'Set up an authenticator app' })).toBeInTheDocument()
})

it('cancelling the setup leaves it off', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: setup })
  renderWithProviders(<AuthenticatorCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Set up an authenticator app' }))
  await userEvent.click(await screen.findByRole('button', { name: 'Cancel' }))
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Set up an authenticator app' })).toBeInTheDocument()
})

it('stays hidden when the status cannot be read', async () => {
  vi.mocked(api.get).mockRejectedValue(new Error('down'))
  const { container } = renderWithProviders(<AuthenticatorCard />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})
