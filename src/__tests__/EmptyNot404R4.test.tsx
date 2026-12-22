import { afterEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'

import QuestionnaireAnswers from '../components/clients/QuestionnaireAnswers'
import api from '../api/client'
import { renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

afterEach(() => vi.clearAllMocks())

// R4: answers not filled in yet come as 200 with null, not as a 404
it('offers the questionnaire link when the answers come back empty', async () => {
  resetStores()
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/businesses/me/questionnaires/') return { data: [{ id: 1, name: 'Intake', description: null, fields: [],
      service_id: 5, published_version: 2, updated_at: '2030-01-01T10:00:00Z' }] }
    if (url === '/visits/7/questionnaire') return { data: null }
    throw new Error(`unexpected ${url}`)
  })
  renderWithProviders(<QuestionnaireAnswers visitId={7} serviceId={5} />)
  expect(await screen.findByRole('button', { name: 'Create questionnaire link' })).toBeInTheDocument()
})
