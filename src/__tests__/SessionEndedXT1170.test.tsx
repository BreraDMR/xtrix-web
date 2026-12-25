import { beforeEach, expect, it, vi } from 'vitest'
import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import PrivateRoute from '../components/PrivateRoute'
import Login from '../pages/Login'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import { useAuthStore } from '../store/authStore'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'
import { pickVisitClient } from '../test/visitClient'

// XT-1170: a session that runs out while a visit is being filled says so, and the visit can be restored
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const ENDED = 'Your session has ended. Sign in again to continue.'
const jana = { id: 3, full_name: 'Jana Nováková', contact_phone: '+420777000111', language: 'cs', created_at: '2026-10-01T10:00:00' }

beforeEach(() => { vi.clearAllMocks(); resetStores(); sessionStorage.clear() })

function app(path: string) {
  return render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    <MemoryRouter initialEntries={[path]}><Routes>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<PrivateRoute><p>Calendar</p></PrivateRoute>} />
    </Routes></MemoryRouter>
  </QueryClientProvider>)
}

it('the login page says the session ended when it ran out in the app', async () => {
  useAuthStore.getState().setAuth('token', { id: 7, full_name: 'Jane', role: 'business_owner', business_id: 1, employer_id: null })
  app('/app/calendar')
  expect(await screen.findByText('Calendar')).toBeInTheDocument()
  act(() => useAuthStore.getState().logout())
  expect(await screen.findByText(ENDED)).toBeInTheDocument()
})

it('a first visit to a private page does not talk about an ended session', async () => {
  app('/app/calendar')
  expect(await screen.findByRole('button', { name: /sign in|log in/i })).toBeInTheDocument()
  expect(screen.queryByText(ENDED)).not.toBeInTheDocument()
})

it('the logout button does not talk about an ended session', async () => {
  useAuthStore.getState().setAuth('token', { id: 7, full_name: 'Jane', role: 'business_owner', business_id: 1, employer_id: null })
  app('/app/calendar')
  expect(await screen.findByText('Calendar')).toBeInTheDocument()
  act(() => useAuthStore.getState().logout(true))
  expect(await screen.findByRole('button', { name: /sign in|log in/i })).toBeInTheDocument()
  expect(screen.queryByText(ENDED)).not.toBeInTheDocument()
})

async function fillVisit() {
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': [jana], '/services/': [] }))
  const view = renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
  await pickVisitClient('Jana Nováková')
  await userEvent.type(screen.getByLabelText(/^Note/), 'Bring the long hair photo')
  return view
}

it('a new visit left unsaved is offered back to the same person', async () => {
  signIn({ id: 7, role: 'specialist' })
  const first = await fillVisit()
  first.unmount()
  renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
  await userEvent.click(await screen.findByRole('button', { name: 'Restore' }))
  expect(screen.getByLabelText(/^Note/)).toHaveValue('Bring the long hair photo')
  expect(screen.getByDisplayValue('Jana Nováková')).toBeInTheDocument()
})

it('another person does not get the draft, and a saved visit leaves none', async () => {
  signIn({ id: 7, role: 'specialist' })
  const first = await fillVisit()
  first.unmount()
  signIn({ id: 8, role: 'specialist' })
  const other = renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
  await screen.findByRole('button', { name: /create visit/i })
  expect(screen.queryByRole('button', { name: 'Restore' })).not.toBeInTheDocument()
  other.unmount()

  signIn({ id: 7, role: 'specialist' })
  vi.mocked(api.post).mockResolvedValue({ data: { id: 9 } })
  const saving = await fillVisit()
  await userEvent.click(screen.getByRole('button', { name: /create visit/i }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/', expect.anything()))
  saving.unmount()
  renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
  await screen.findByRole('button', { name: /create visit/i })
  expect(screen.queryByRole('button', { name: 'Restore' })).not.toBeInTheDocument()
})
