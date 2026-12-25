import { StrictMode } from 'react'
import { act, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import { renderWithProviders, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const visit = { id: 9, client_id: 3, specialist_id: 7, service_name: 'Haircut', status: 'planned', note: 'Original note',
  date_start: '2026-03-10T01:30:00Z', date_end: '2026-03-10T02:15:00Z', items: [] }

// Strict mode loads the visit twice. A slow answer to the older load used to wipe what was typed after the newer one.
it('keeps the typed note when an older load of the visit answers late', async () => {
  signIn({ id: 7, role: 'specialist' })
  const answers: Array<() => void> = []
  const rest = routes({ '/clients/': [], '/services/': [], '/businesses/me': { id: 1, name: 'Lotos', timezone: 'Europe/Prague' } })
  vi.mocked(api.get).mockImplementation((url, config) => url === '/visits/9'
    ? new Promise(resolve => { answers.push(() => resolve({ data: visit })) })
    : rest(url, config))
  renderWithProviders(<StrictMode><VisitForm visitId={9} onSuccess={() => {}} onCancel={() => {}} /></StrictMode>)
  await waitFor(() => expect(answers.length).toBeGreaterThan(1))
  await act(async () => { answers[answers.length - 1]() })
  const note = screen.getByLabelText('Notes')
  await waitFor(() => expect(note).toHaveValue('Original note'))
  await userEvent.clear(note)
  await userEvent.type(note, 'Changed')
  await act(async () => { answers[0]() })
  expect(note).toHaveValue('Changed')
})
