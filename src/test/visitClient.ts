import { expect } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// XT-1152: the visit form finds the client by typing; pick the one whose name starts the suggestion
export const visitClientField = () => screen.getByRole('combobox', { name: /^(Client|Klient|Клиент|Kunde)/ })

// the field opens once the salon's clients are loaded
export async function visitClientsLoaded() {
  await waitFor(() => expect(visitClientField()).toBeEnabled())
}

export async function pickVisitClient(name: string) {
  await visitClientsLoaded()
  const field = visitClientField()
  await userEvent.clear(field)
  await userEvent.type(field, name)
  await userEvent.click(await screen.findByRole('option', { name: new RegExp(`^${escape(name)}( ·|$)`) }))
}
