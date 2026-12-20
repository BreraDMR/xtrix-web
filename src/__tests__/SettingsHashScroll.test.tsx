import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import Settings from '../pages/Settings'
import api from '../api/client'
import { resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn() } }))

const preferences = {
  id: 1, user_id: 2, language: 'en', theme: 'light', email_notifications: true,
  push_notifications: false, auto_save_enabled: false, auto_save_interval: 30,
}
const me = { id: 2, email: 'solo@example.com', full_name: 'Solo', role: 'specialist', is_active: true }

const scrolled = vi.fn()
const original = Element.prototype.scrollIntoView

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 2, role: 'specialist' })
  Element.prototype.scrollIntoView = function (this: Element) {
    // remember what was on the page above the card when the scroll happened
    scrolled(this.id, Boolean(document.getElementById('settings-password')))
  }
})
afterEach(() => { Element.prototype.scrollIntoView = original })

// cards above the target appear only when their own request answers; scrolling before that
// lands on the card and then watches it slide down out of view
it('scrolls to the linked card only after the cards above it have loaded', async () => {
  let answerMe!: (value: { data: typeof me }) => void
  const serve = routes({ '/user-preferences/me': preferences })
  vi.mocked(api.get).mockImplementation((url: string, config?: unknown) => url === '/users/me'
    ? new Promise(resolve => { answerMe = resolve }) as never
    : serve(url, config as never))
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={['/app/settings#settings-onboarding']}><Settings /></MemoryRouter>
    </QueryClientProvider>,
  )
  await screen.findByRole('heading', { name: 'Hints and tour' })
  await waitFor(() => expect(answerMe).toBeTypeOf('function'))
  expect(scrolled).not.toHaveBeenCalled()
  answerMe({ data: me })
  await waitFor(() => expect(scrolled).toHaveBeenCalledWith('settings-onboarding', true))
  expect(scrolled).toHaveBeenCalledTimes(1)
})
