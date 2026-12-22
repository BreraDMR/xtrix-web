import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitWork from '../components/work/VisitWork'
import ClientWork from '../components/work/ClientWork'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const photo = { id: 3, kind: 'before', filename: 'b.png', content_type: 'image/png', size_bytes: 10,
  uploaded_at: '2026-12-20T10:00:00Z', url: '/visits/5/work/photos/3/file' }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  globalThis.URL.createObjectURL = vi.fn(() => 'blob:photo')
  globalThis.URL.revokeObjectURL = vi.fn()
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/visits/5/work') return { data: { visit_id: 5, formula: '7.1 + 6%', photos: [photo] } }
    if (url === '/clients/9/work') return { data: [{ visit_id: 5, date_start: '2026-12-20T10:00:00Z', service_name: 'Colour',
      formula: '7.1 + 6%', photos: [photo] }] }
    if (url.endsWith('/file')) return { data: new Blob(['x'], { type: 'image/png' }) }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.put).mockResolvedValue({ data: { visit_id: 5, formula: '8.0', photos: [photo] } })
  vi.mocked(api.post).mockResolvedValue({ data: { ...photo, id: 4, kind: 'after' } })
})

describe('visit formula and photos (R9)', () => {
  it('saves the formula and adds an after photo', async () => {
    renderWithProviders(<VisitWork visitId={5} />)
    const formula = await screen.findByLabelText('Formula / mix')
    expect(formula).toHaveValue('7.1 + 6%')
    expect(await screen.findByRole('img', { name: 'Before: b.png' })).toBeInTheDocument()
    await userEvent.clear(formula)
    await userEvent.type(formula, '8.0')
    await userEvent.click(screen.getByRole('button', { name: 'Save formula' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/visits/5/work', { formula: '8.0' }))
    const file = new File([new Uint8Array([0x89, 0x50])], 'after.png', { type: 'image/png' })
    await userEvent.upload(screen.getByLabelText('Add an after photo'), file)
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/5/work/photos', expect.any(FormData),
      expect.objectContaining({ params: { kind: 'after' } })))
  })

  it('shows the history on the client card', async () => {
    renderWithProviders(<ClientWork clientId={9} />)
    expect(await screen.findByText('7.1 + 6%')).toBeInTheDocument()
    expect(screen.getByText(/Colour/)).toBeInTheDocument()
  })
})
