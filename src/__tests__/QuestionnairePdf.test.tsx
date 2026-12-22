import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import QuestionnaireAnswers from '../components/clients/QuestionnaireAnswers'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn() } }))

const answers = {
  version: 1, name: 'Consent', description: null,
  fields: [{ key: 'agree', label: 'I agree', type: 'boolean', required: true }],
  answers: { agree: true }, submitted_at: '2026-12-22T10:00:00Z',
}

describe('questionnaire PDF', () => {
  const createObjectURL = vi.fn(() => 'blob:pdf')
  const revokeObjectURL = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    Object.assign(URL, { createObjectURL, revokeObjectURL })
  })
  afterEach(() => vi.restoreAllMocks())

  it('downloads the filled questionnaire through the API with the staff session', async () => {
    const blob = new Blob(['%PDF-1.4'], { type: 'application/pdf' })
    vi.mocked(api.get).mockImplementation(async (url: string) =>
      url === '/visits/3/questionnaire/pdf' ? { data: blob } : { data: answers })
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    renderWithProviders(<QuestionnaireAnswers visitId={3} />)

    await userEvent.click(await screen.findByRole('button', { name: 'Download PDF' }))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/visits/3/questionnaire/pdf', { responseType: 'blob' }))
    expect(createObjectURL).toHaveBeenCalledWith(blob)
    expect(click).toHaveBeenCalled()
  })

  it('says so when the PDF cannot be made', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url === '/visits/3/questionnaire/pdf') throw apiError(500, 'boom')
      return { data: answers }
    })
    renderWithProviders(<QuestionnaireAnswers visitId={3} />)
    await userEvent.click(await screen.findByRole('button', { name: 'Download PDF' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not download the PDF. Try again.')
  })
})
