import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn() },
}))

const status = {
  enabled: true, voice_enabled: false, assistant: { name: 'Sasha', gender: 'female', is_default: true },
  limit: 100, used: 0, resets_at: '2026-11-01T00:00:00Z',
}

function feature(key: string, enabled: boolean) {
  return { key, enabled, default: true, requires: [], paid: false }
}

function renderLayout() {
  return renderWithProviders(
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<h1>Home</h1>} />
      </Route>
    </Routes>,
  )
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 5, role: 'business_owner', business_id: 1 })
})

it('hides the screens of features the salon switched off', async () => {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha' },
    '/assistant/status': status,
    '/businesses/me/features': [
      feature('loyalty', false), feature('waitlist', false), feature('campaigns', true),
      feature('questionnaires', false), feature('assistant', false),
    ],
  }))
  renderLayout()
  const nav = screen.getByRole('navigation', { name: 'PRIMARY' })
  // the menu first shows everything, then drops what the switches turn off
  await waitFor(() => expect(within(nav).queryByRole('link', { name: 'Loyalty' })).not.toBeInTheDocument())
  expect(within(nav).getByRole('link', { name: 'Campaigns' })).toBeInTheDocument()
  expect(within(nav).queryByRole('link', { name: 'Waitlist' })).not.toBeInTheDocument()
  expect(within(nav).queryByRole('link', { name: 'Questionnaires' })).not.toBeInTheDocument()
  expect(within(screen.getByRole('banner')).queryByRole('button', { name: /Open the assistant/ })).not.toBeInTheDocument()
})

it('keeps every screen while the switches are unknown', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': null, '/assistant/status': status }))
  renderLayout()
  const nav = screen.getByRole('navigation', { name: 'PRIMARY' })
  expect(await within(nav).findByRole('link', { name: 'Loyalty' })).toBeInTheDocument()
  expect(within(nav).getByRole('link', { name: 'Waitlist' })).toBeInTheDocument()
  expect(await within(screen.getByRole('banner')).findByRole('button', { name: /Open the assistant/ })).toBeInTheDocument()
})
