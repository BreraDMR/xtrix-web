import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'

import api from '../api/client'
import GoogleSignIn from '../components/auth/GoogleSignIn'
import Register from '../pages/Register'
import { VisitorRegister } from '../pages/visitor/VisitorAuth'
import { apiError, renderWithProviders, resetStores, routes } from '../test/render'
import { mockVisitorApi, renderVisitor, resetVisitor } from '../test/visitor'
import { loadGoogleIdentity, type GoogleIdentity } from '../utils/googleIdentity'

// XT-1194: when the legal texts are published (GET /public/legal), signing up asks to accept them with a checkbox
// that links their pages and sends accepted_legal_versions; without published versions the screens stay as they are.
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))
vi.mock('../utils/googleIdentity', () => ({ loadGoogleIdentity: vi.fn() }))

const PUBLISHED = { terms: '2027-01-15', dpa: '2027-01-15', visitor_terms: '2027-01-16',
  urls: { terms: 'https://xtrix.test/terms', dpa: 'https://xtrix.test/dpa', visitor_terms: 'https://xtrix.test/visitor-terms' } }
const NONE = { terms: null, dpa: null, visitor_terms: null, urls: { terms: null, dpa: null, visitor_terms: null } }
const session = { session_token: 'fresh-visitor', expires_at: new Date(Date.now() + 86_400_000).toISOString() }

function crm(legal: unknown) {
  vi.mocked(api.get).mockImplementation(routes({
    '/public/legal': legal,
    '/specialist-profiles/types': { categories: {} },
    '/users/me': { id: 5, full_name: 'Jana Owner', role: 'business_owner' },
    '/auth/google/config': { enabled: false, client_id: null },
  }) as never)
  vi.mocked(api.post).mockImplementation((async (url: string) => url === '/users/login'
    ? { data: { access_token: 'a', refresh_token: 'r' } } : { data: { id: 5 } }) as typeof api.post)
}

async function fillRegister() {
  renderWithProviders(<Routes><Route path="/" element={<Register />} /><Route path="/app" element={<h1>Workspace</h1>} /></Routes>)
  await userEvent.type(await screen.findByLabelText(/full name/i), 'Jana Owner')
  await userEvent.type(screen.getByLabelText(/email/i), 'jana@example.com')
  await userEvent.type(screen.getByLabelText(/^password/i), 'Str0ng!pass')
  await userEvent.type(screen.getByLabelText(/confirm password/i), 'Str0ng!pass')
  await userEvent.selectOptions(screen.getByLabelText(/role/i), 'business_owner')
}
const submit = () => userEvent.click(document.querySelector('form button[type="submit"]')!)

beforeEach(() => { vi.clearAllMocks(); resetStores(); resetVisitor() })
afterEach(() => { window.location.hash = '' })

it('asks a new salon account to accept the terms and the processing agreement, linking both', async () => {
  crm(PUBLISHED)
  await fillRegister()
  const consent = await screen.findByRole('checkbox', { name: /terms of use and the data processing agreement/ })
  expect(screen.getByRole('link', { name: 'Terms of use' })).toHaveAttribute('href', PUBLISHED.urls.terms)
  expect(screen.getByRole('link', { name: 'Data processing agreement' })).toHaveAttribute('href', PUBLISHED.urls.dpa)
  await submit()
  expect(await screen.findByText('Accept the terms to continue.')).toBeInTheDocument()
  expect(api.post).not.toHaveBeenCalledWith('/users/', expect.anything())
  await userEvent.click(consent)
  await submit()
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/users/', expect.objectContaining({
    accepted_legal_versions: { terms: '2027-01-15', dpa: '2027-01-15' } })))
})

it('keeps the sign-up as it is while nothing is published', async () => {
  crm(NONE)
  await fillRegister()
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/public/legal', expect.anything()))
  expect(screen.queryByRole('checkbox', { name: /terms of use/ })).not.toBeInTheDocument()
  await submit()
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/users/', expect.not.objectContaining({ accepted_legal_versions: expect.anything() })))
})

it('a visitor accepts the visitor account terms when creating the account', async () => {
  window.location.hash = '#token=reg-123'
  const { calls } = mockVisitorApi({ 'GET /public/legal': { status: 200, data: PUBLISHED },
    'POST /visitor/auth/register/complete': { status: 201, data: session } })
  renderVisitor({ '/visitor/register': <VisitorRegister /> }, '/visitor/register')
  await userEvent.type(await screen.findByLabelText('New password'), 'Str0ng-pass')
  await userEvent.type(screen.getByLabelText('Repeat the password'), 'Str0ng-pass')
  const consent = await screen.findByRole('checkbox', { name: /terms of the visitor account/ })
  expect(screen.getByRole('link', { name: 'Read the terms' })).toHaveAttribute('href', PUBLISHED.urls.visitor_terms)
  await userEvent.click(screen.getByRole('button', { name: 'Create the account' }))
  expect(await screen.findByText('Accept the terms to continue.')).toBeInTheDocument()
  await userEvent.click(consent)
  await userEvent.click(screen.getByRole('button', { name: 'Create the account' }))
  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/visitor/visits'))
  const complete = calls.find((call) => call.url?.includes('register/complete'))!
  expect(JSON.parse(String(complete.data))).toEqual({ token: 'reg-123', new_password: 'Str0ng-pass',
    accepted_legal_versions: { visitor_terms: '2027-01-16' } })
})

it('a Google sign-up refused for the terms shows them and goes through once accepted', async () => {
  let callback: (answer: { credential: string }) => void = () => {}
  const identity = { initialize: vi.fn<GoogleIdentity['initialize']>((options) => { callback = options.callback }), renderButton: vi.fn(), cancel: vi.fn() }
  vi.mocked(loadGoogleIdentity).mockResolvedValue(identity)
  vi.mocked(api.get).mockImplementation(routes({ '/auth/google/config': { enabled: true, client_id: 'c.apps.googleusercontent.com' },
    '/public/legal': PUBLISHED, '/users/me': { id: 9, full_name: 'Jane', role: 'business_owner' } }) as never)
  vi.mocked(api.post).mockImplementation((async (url: string, body: { accepted_legal_versions?: unknown }) => {
    if (url === '/auth/google/nonce') return { data: { nonce: 'server-nonce', expires_in: 600 } }
    if (!body?.accepted_legal_versions) throw apiError(422, 'Accept the terms', { code: 'legal_acceptance_required', versions: { terms: '2027-01-15', dpa: '2027-01-15' } })
    return { data: { requires_2fa: false, access_token: 'access', refresh_token: 'refresh' } }
  }) as typeof api.post)
  renderWithProviders(<Routes><Route path="/" element={<GoogleSignIn />} /><Route path="/app" element={<h1>Workspace</h1>} /></Routes>)
  await waitFor(() => expect(identity.renderButton).toHaveBeenCalled())
  await act(async () => callback({ credential: 'google-credential' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('To create an account, accept the terms first.')
  const form = screen.getByRole('checkbox', { name: /terms of use and the data processing agreement/ }).closest('form')!
  const go = within(form).getByRole('button', { name: 'Continue' })
  expect(go).toBeDisabled()
  await userEvent.click(within(form).getByRole('checkbox'))
  await userEvent.click(go)
  expect(api.post).toHaveBeenLastCalledWith('/auth/google/login', { credential: 'google-credential', nonce: 'server-nonce',
    role: 'business_owner', accepted_legal_versions: { terms: '2027-01-15', dpa: '2027-01-15' } })
  expect(await screen.findByRole('heading', { name: 'Workspace' })).toBeInTheDocument()
})
