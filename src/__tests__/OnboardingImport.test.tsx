import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Welcome from '../components/onboarding/Welcome'
import Clients from '../pages/Clients'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), patch: vi.fn(), put: vi.fn(), post: vi.fn() } }))

const onboarding = (persona: string, businessDone: boolean) => ({
  persona, welcome_dismissed: false, checklist_dismissed: false, dismissed_hints: ['clients'],
  completed_steps: businessDone ? 1 : 0, total_steps: 3, progress_percent: businessDone ? 33 : 0, next_step: 'service',
  steps: [
    { key: 'business', completed: businessDone, available: true },
    { key: 'service', completed: false, available: true },
    { key: 'schedule', completed: false, available: true },
  ],
})

const emptyClients = (extra: Record<string, unknown> = {}) => (url: string, config?: unknown) =>
  url === '/clients/'
    ? Promise.resolve({ data: { items: [], page: 1, per_page: 20, total: 0, pages: 0 } })
    : routes(extra)(url, config as never)

beforeEach(() => { vi.clearAllMocks(); resetStores() })

describe('import as a way to start', () => {
  it('offers an owner with a business to bring clients over from another system', async () => {
    signIn({ id: 8, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({ '/onboarding/me': onboarding('owner', true) }))
    renderWithProviders(<Welcome />)
    expect(await screen.findByRole('link', { name: 'Import from another system' })).toHaveAttribute('href', '/app/import')
  })

  it('does not offer it before the business exists, or to staff', async () => {
    signIn({ id: 8, role: 'business_owner' })
    vi.mocked(api.get).mockImplementation(routes({ '/onboarding/me': onboarding('owner', false) }))
    const { unmount } = renderWithProviders(<Welcome />)
    expect(await screen.findByText(/Create your business/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Import from another system' })).not.toBeInTheDocument()
    unmount()

    signIn({ id: 9, role: 'employee', business_id: 1, employer_id: 8 })
    vi.mocked(api.get).mockImplementation(routes({ '/onboarding/me': onboarding('staff', true) }))
    renderWithProviders(<Welcome />)
    await screen.findByRole('link')
    expect(screen.queryByRole('link', { name: 'Import from another system' })).not.toBeInTheDocument()
  })
})

describe('an empty client list', () => {
  it('says there are no clients yet and offers both ways to start, even after the hint is dismissed', async () => {
    signIn({ id: 8, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(emptyClients({ '/onboarding/me': onboarding('owner', true) }) as never)
    renderWithProviders(<Clients />)
    expect(await screen.findByText('No clients yet')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Import from another system' })).toHaveAttribute('href', '/app/import')
    expect(screen.getAllByRole('button', { name: 'Add client' }).length).toBeGreaterThan(0)
  })

  it('does not offer the import to staff, who cannot import', async () => {
    signIn({ id: 9, role: 'employee', business_id: 1, employer_id: 8 })
    vi.mocked(api.get).mockImplementation(emptyClients({ '/onboarding/me': onboarding('staff', true) }) as never)
    renderWithProviders(<Clients />)
    expect(await screen.findByText('No clients yet')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Import from another system' })).not.toBeInTheDocument()
  })
})
