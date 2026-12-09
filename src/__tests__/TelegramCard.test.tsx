import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import TelegramCard from '../components/settings/TelegramCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

let status: Schema<'TelegramStatusOut'>

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  status = { linked: false, username: null, linked_at: null, bot_username: 'XtrixBot' }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/telegram/me') return { data: status }
    throw new Error(`unexpected ${url}`)
  })
})

it('gives a one-time link to the bot and checks the result', async () => {
  const link: Schema<'TelegramLinkOut'> = { url: 'https://t.me/XtrixBot?start=abc', expires_at: '2026-12-01T10:15:00Z' }
  vi.mocked(api.post).mockResolvedValue({ data: link })
  renderWithProviders(<TelegramCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Link Telegram' }))
  expect(api.post).toHaveBeenCalledWith('/telegram/link')
  const open = await screen.findByRole('link', { name: 'Open the bot in Telegram' })
  expect(open).toHaveAttribute('href', link.url)
  expect(open).toHaveAttribute('target', '_blank')

  status = { ...status, linked: true, username: 'ann_tg', linked_at: '2026-12-01T10:01:00Z' }
  await userEvent.click(screen.getByRole('button', { name: 'I pressed Start' }))
  expect(await screen.findByText('Linked: @ann_tg')).toBeInTheDocument()
})

it('unlinks a linked chat', async () => {
  status = { ...status, linked: true, username: 'ann_tg', linked_at: '2026-12-01T10:01:00Z' }
  vi.mocked(api.delete).mockImplementation(async () => {
    status = { ...status, linked: false, username: null, linked_at: null }
    return { data: null }
  })
  renderWithProviders(<TelegramCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Unlink' }))
  expect(api.delete).toHaveBeenCalledWith('/telegram/me')
  expect(await screen.findByRole('button', { name: 'Link Telegram' })).toBeInTheDocument()
})

it('stays hidden while the server has no bot', async () => {
  status = { ...status, bot_username: null }
  const { container } = renderWithProviders(<TelegramCard />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})
