import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, AxiosHeaders } from 'axios'

import api from '../api/client'
import QuestionnairePage from '../pages/booking/Questionnaire'
import { renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

// W75: the guest attaches files to the questionnaire through the reserve + upload endpoints
const form = {
  version: 1, name: 'Intake', description: null,
  fields: [{ key: 'allergies', label: 'Allergies', type: 'text', required: false, max_length: 200 }],
  expires_at: '2027-01-01T10:00:00Z', submitted_at: null, consent_version: '2026-12-23',
}
const tokenHeader = { headers: { 'X-Questionnaire-Token': 'guest-token' } }

function apiError(status: number, detail: string) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('failed', 'ERR', config, null, {
    status, statusText: '', headers: {}, config, data: { detail },
  })
}

function png(name = 'rash.png', size = 2048) {
  return new File([new Uint8Array(size)], name, { type: 'image/png' })
}

describe('questionnaire attachments', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    sessionStorage.clear()
    sessionStorage.setItem('questionnaire_token', 'guest-token')
    vi.mocked(api.get).mockResolvedValue({ data: form })
  })

  it('opens the file picker only after the health-data consent', async () => {
    renderWithProviders(<QuestionnairePage />)
    const picker = await screen.findByLabelText('Attach files')
    expect(picker).toBeDisabled()
    expect(screen.getByText(/tick the consent above to attach files/i)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('checkbox', { name: /including health data/i }))
    expect(picker).toBeEnabled()
  })

  it('reserves, uploads and lists the file', async () => {
    vi.mocked(api.post).mockImplementation(async (url: string) => {
      if (url === '/public/questionnaires/attachments') {
        return { data: { attachment_id: 7, upload_url: '/public/questionnaires/attachments/7/file', upload_fields: {} } }
      }
      return { data: { id: 7, filename: 'rash.png', content_type: 'image/png', size_bytes: 2048, uploaded_at: '2026-12-23T10:00:00Z' } }
    })
    renderWithProviders(<QuestionnairePage />)
    await userEvent.click(await screen.findByRole('checkbox', { name: /including health data/i }))
    await userEvent.upload(screen.getByLabelText('Attach files'), png())

    expect(await screen.findByText('rash.png')).toBeInTheDocument()
    expect(api.post).toHaveBeenNthCalledWith(1, '/public/questionnaires/attachments',
      { filename: 'rash.png', content_type: 'image/png', size_bytes: 2048 }, tokenHeader)
    const [uploadUrl, body, options] = vi.mocked(api.post).mock.calls[1]
    expect(uploadUrl).toBe('/public/questionnaires/attachments/7/file')
    expect(body).toBeInstanceOf(FormData)
    expect((body as FormData).get('file')).toBeInstanceOf(File)
    expect(options).toMatchObject({ headers: { 'X-Questionnaire-Token': 'guest-token' } })
  })

  it('refuses a wrong type or an oversized file without calling the api', async () => {
    renderWithProviders(<QuestionnairePage />)
    await userEvent.click(await screen.findByRole('checkbox', { name: /including health data/i }))
    const picker = screen.getByLabelText('Attach files')

    await userEvent.upload(picker, new File(['x'], 'notes.txt', { type: 'text/plain' }), { applyAccept: false })
    expect(await screen.findByText(/JPEG, PNG, WebP or PDF/)).toBeInTheDocument()

    await userEvent.upload(picker, png('huge.png', 10 * 1024 * 1024 + 1))
    expect(await screen.findByText(/up to 10 MB/)).toBeInTheDocument()
    expect(api.post).not.toHaveBeenCalled()
  })

  it('shows the api reason when the limit is reached', async () => {
    vi.mocked(api.post).mockRejectedValue(apiError(409, 'This visit already has the maximum number of files.'))
    renderWithProviders(<QuestionnairePage />)
    await userEvent.click(await screen.findByRole('checkbox', { name: /including health data/i }))
    await userEvent.upload(screen.getByLabelText('Attach files'), png())

    expect(await screen.findByText('This visit already has the maximum number of files.')).toBeInTheDocument()
    await waitFor(() => expect(api.post).toHaveBeenCalledTimes(1))
    expect(screen.queryByText('rash.png')).not.toBeInTheDocument()
  })
})
