import { afterAll, beforeEach, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitorProfile from '../pages/visitor/VisitorProfile'
import { VisitorLogin } from '../pages/visitor/VisitorAuth'
import { RequireVisitor } from '../components/visitor/VisitorUi'
import { resetStores } from '../test/render'
import { error, mockVisitorApi, renderVisitor, resetVisitor, signInVisitor } from '../test/visitor'
import { useVisitorSession } from '../store/visitorSession'

// W47: the visitor deletes the account from the cabinet (DELETE /visitor/me), as app stores require.
const originalShow = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal')
Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: function(this: HTMLDialogElement) { this.open = true } })
afterAll(() => { if (originalShow) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShow) })

const me = { status: 200, data: { id: 7, email: 'jana@example.com', email_verified_at: '2026-10-01T10:00:00Z', created_at: '2026-10-01T10:00:00Z', has_password: true, google_connected: false } }
const noGoogle = { 'GET /visitor/auth/google/config': { status: 200, data: { enabled: false, client_id: null } } }
const session = { session_token: 'fresh', expires_at: new Date(Date.now() + 86_400_000).toISOString() }
const routes = {
  '/visitor/profile': <RequireVisitor><VisitorProfile /></RequireVisitor>,
  '/visitor/login': <VisitorLogin />,
}

beforeEach(() => { resetStores(); resetVisitor(); signInVisitor() })

it('explains what goes and deletes the account only after confirming', async () => {
  const { calls } = mockVisitorApi({ 'GET /visitor/me': me, ...noGoogle, 'DELETE /visitor/me': { status: 204 } })
  renderVisitor(routes, '/visitor/profile')
  const section = await screen.findByRole('region', { name: 'Delete account' })
  expect(within(section).getByText(/Salons keep their own records of your visits/)).toBeInTheDocument()
  await userEvent.click(within(section).getByRole('button', { name: 'Delete account' }))
  const dialog = screen.getByRole('dialog', { name: 'Delete your account?' })
  await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))
  expect(calls.some(call => call.method === 'delete')).toBe(false)
  await userEvent.click(within(section).getByRole('button', { name: 'Delete account' }))
  await userEvent.click(within(screen.getByRole('dialog', { name: 'Delete your account?' })).getByRole('button', { name: 'Delete for good' }))
  expect(await screen.findByText('Your account has been deleted.')).toBeInTheDocument()
  expect(screen.getByTestId('location')).toHaveTextContent('/visitor/login')
  expect(useVisitorSession.getState().session).toBeNull()
  expect(calls.filter(call => call.method === 'delete' && call.url === '/visitor/me')).toHaveLength(1)
})

it('asks to sign in again on the 5-minute rule and asks once more before deleting', async () => {
  let attempts = 0
  mockVisitorApi({
    'GET /visitor/me': me, ...noGoogle,
    'DELETE /visitor/me': () => (++attempts === 1 ? error(403, 'Please sign in again') : { status: 204 }),
    'POST /visitor/auth/login': { status: 200, data: session },
    'POST /visitor/auth/logout': { status: 204 },
  })
  renderVisitor(routes, '/visitor/profile')
  await userEvent.click(await screen.findByRole('button', { name: 'Delete account' }))
  await userEvent.click(within(screen.getByRole('dialog', { name: 'Delete your account?' })).getByRole('button', { name: 'Delete for good' }))
  expect(await screen.findByRole('heading', { name: 'Sign in again' })).toBeInTheDocument()
  await userEvent.type(screen.getByLabelText('Email'), 'jana@example.com')
  await userEvent.type(screen.getByLabelText('Password'), 'secret')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
  // back on the profile the question is asked again: nothing is deleted without a fresh "yes"
  const dialog = await screen.findByRole('dialog', { name: 'Delete your account?' })
  expect(attempts).toBe(1)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Delete for good' }))
  expect(await screen.findByText('Your account has been deleted.')).toBeInTheDocument()
  expect(attempts).toBe(2)
})

it('keeps the account and says so when deleting fails', async () => {
  mockVisitorApi({ 'GET /visitor/me': me, ...noGoogle, 'DELETE /visitor/me': error(500, 'Oops') })
  renderVisitor(routes, '/visitor/profile')
  await userEvent.click(await screen.findByRole('button', { name: 'Delete account' }))
  const dialog = screen.getByRole('dialog', { name: 'Delete your account?' })
  await userEvent.click(within(dialog).getByRole('button', { name: 'Delete for good' }))
  expect(await within(dialog).findByRole('alert')).toHaveTextContent('Oops')
  expect(useVisitorSession.getState().session?.token).toBe('visitor-token')
})
