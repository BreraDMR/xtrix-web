import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Reviews from '../pages/Reviews'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn() },
}))

const review = { id: 4, rating: 2, comment: 'Too long a wait', answered_at: '2026-12-23T10:00:00Z', client_id: 8,
  client_name: 'Rated Guest', visit_id: 11, visit_start: '2026-12-22T09:00:00Z', service_name: 'Cut' }

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
})

it('W62: a staff role with reports sees the salon ratings on their own page', async () => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/reviews': [review] }))
  renderWithProviders(<Reviews />)
  expect(await screen.findByRole('heading', { name: 'Visit ratings' })).toBeInTheDocument()
  expect(await screen.findByRole('link', { name: 'Rated Guest' })).toBeInTheDocument()
  expect(screen.getByText('Too long a wait')).toBeInTheDocument()
})

it('W62: without the client name (role without clients) there is no empty link', async () => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/reviews': [{ ...review, client_name: null }] }))
  renderWithProviders(<Reviews />)
  expect(await screen.findByText('Too long a wait')).toBeInTheDocument()
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(screen.getByText('2/5')).toBeInTheDocument()
})
