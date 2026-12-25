import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import api from '../api/client'
import HelpPanel from '../components/HelpPanel'
import { apiError, renderWithProviders, resetStores, routes } from '../test/render'

// XT-1208: «Write to us» in the help panel - a short message (a contact if wanted) to support with the screen, the
// app version and the language. The api says whether a support address is set; without it the form is not there.
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

function openAt(path: string, enabled: boolean) {
  vi.mocked(api.get).mockImplementation(routes({ '/support/config': { enabled } }) as never)
  renderWithProviders(<MemoryRouter initialEntries={[path]}><HelpPanel onClose={() => {}} /></MemoryRouter>, { router: false })
}

beforeEach(() => { vi.clearAllMocks(); resetStores() })

it('has no form while support has no address', async () => {
  openAt('/app/calendar', false)
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/support/config', expect.anything()))
  expect(screen.queryByRole('region', { name: 'Write to us' })).not.toBeInTheDocument()
})

it('sends the message with the screen, the version and the language', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { status: 'sent' } })
  openAt('/app/calendar', true)
  const form = await screen.findByRole('region', { name: 'Write to us' })
  expect(within(form).getByText(/health/i)).toBeInTheDocument()
  const send = within(form).getByRole('button', { name: 'Send' })
  expect(send).toBeDisabled()
  await userEvent.type(within(form).getByLabelText('Message'), 'The calendar does not scroll')
  await userEvent.type(within(form).getByLabelText(/How to reach you/), '+420 777 000 111')
  await userEvent.click(send)
  expect(api.post).toHaveBeenCalledWith('/support/messages', {
    message: 'The calendar does not scroll', contact: '+420 777 000 111', screen: '/app/calendar',
    language: 'en', app_version: expect.any(String) })
  expect(await within(form).findByRole('status')).toHaveTextContent('Message sent')
  expect(within(form).getByLabelText('Message')).toHaveValue('')
})

it('keeps the text when sending failed', async () => {
  vi.mocked(api.post).mockRejectedValue(apiError(503, 'The message could not be sent.', { code: 'support_send_failed' }))
  openAt('/app', true)
  const form = await screen.findByRole('region', { name: 'Write to us' })
  await userEvent.type(within(form).getByLabelText('Message'), 'Hello')
  await userEvent.click(within(form).getByRole('button', { name: 'Send' }))
  expect(await within(form).findByRole('alert')).toHaveTextContent('The message was not sent. Try again later.')
  expect(within(form).getByLabelText('Message')).toHaveValue('Hello')
})
