import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import MessageTemplatesCard from '../components/notifications/MessageTemplatesCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const item = (kind: string, language: string, customized = false): Schema<'MessageTemplateOut'> => ({
  kind, language, customized,
  subject: customized ? `My ${kind} ${language}` : `Default ${kind} ${language}`,
  body: customized ? 'Hi {name}' : 'Hello {name}, {link}',
  default_subject: `Default ${kind} ${language}`, default_body: 'Hello {name}, {link}',
})
let list: Schema<'MessageTemplatesOut'>

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  list = {
    variables: ['name', 'when', 'service', 'team', 'link', 'sign'],
    footer: { en: 'Sent from Xtrix', ru: 'Отправлено из Xtrix', cs: 'Odesláno z Xtrix' },
    templates: ['booking_created', 'booking_reminder'].flatMap((kind) =>
      ['en', 'ru', 'cs'].map((language) => item(kind, language, kind === 'booking_reminder' && language === 'cs'))),
  }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/message-templates') return { data: list }
    throw new Error(`unexpected ${url}`)
  })
})

it('saves the salon text for the chosen message and language', async () => {
  vi.mocked(api.put).mockResolvedValue({ data: item('booking_created', 'ru', true) })
  renderWithProviders(<MessageTemplatesCard />)

  const subject = await screen.findByLabelText('Subject')
  expect(subject).toHaveValue('Default booking_created en')
  await userEvent.selectOptions(screen.getByLabelText('Language'), 'ru')
  expect(screen.getByLabelText('Subject')).toHaveValue('Default booking_created ru')
  await userEvent.clear(screen.getByLabelText('Subject'))
  await userEvent.type(screen.getByLabelText('Subject'), 'Ждём вас')
  await userEvent.click(screen.getByRole('button', { name: 'Save text' }))

  expect(api.put).toHaveBeenCalledWith('/businesses/me/message-templates', {
    kind: 'booking_created', language: 'ru', subject: 'Ждём вас', body: 'Hello {name}, {link}',
  })
})

it('says Xtrix signs every message and lists the placeholders', async () => {
  renderWithProviders(<MessageTemplatesCard />)
  expect(await screen.findByText(/Sent from Xtrix/)).toBeInTheDocument()
  expect(screen.getByText(/you can use: \{name\}, \{when\}/)).toBeInTheDocument()
})

it('brings a changed text back to the default', async () => {
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  renderWithProviders(<MessageTemplatesCard />)
  await userEvent.selectOptions(await screen.findByLabelText('Message'), 'booking_reminder')
  await userEvent.selectOptions(screen.getByLabelText('Language'), 'cs')
  expect(screen.getByLabelText('Subject')).toHaveValue('My booking_reminder cs')
  await userEvent.click(screen.getByRole('button', { name: 'Back to the default' }))
  expect(api.delete).toHaveBeenCalledWith('/businesses/me/message-templates',
    { params: { kind: 'booking_reminder', language: 'cs' } })
})

it('shows a preview with sample values', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { subject: 'Hello Anna', text: 'Hello Anna Smith\n\n—\nSent from Xtrix' } })
  renderWithProviders(<MessageTemplatesCard />)
  await screen.findByLabelText('Subject')
  await userEvent.click(screen.getByRole('button', { name: 'Preview' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/message-templates/preview', {
    kind: 'booking_created', language: 'en', subject: 'Default booking_created en', body: 'Hello {name}, {link}',
  })
  expect(await screen.findByText(/Hello Anna Smith/)).toBeInTheDocument()
})

it('edits the Polish and German texts too', async () => {
  list.templates = ['en', 'ru', 'cs', 'pl', 'de'].map((language) => item('booking_created', language))
  list.footer = { ...list.footer, pl: 'Wysłano z Xtrix', de: 'Gesendet mit Xtrix' }
  renderWithProviders(<MessageTemplatesCard />)
  await screen.findByLabelText('Subject')
  for (const language of ['pl', 'de']) {
    await userEvent.selectOptions(screen.getByLabelText('Language'), language)
    expect(screen.getByLabelText('Subject')).toHaveValue(`Default booking_created ${language}`)
  }
  expect(screen.getByText(/Gesendet mit Xtrix/)).toBeInTheDocument()
})
