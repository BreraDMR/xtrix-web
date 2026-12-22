import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PublicShell from '../components/public/PublicShell'
import DepositStep from '../components/booking/DepositStep'
import BookingEmbedCode from '../components/business/BookingEmbedCode'
import { EmbedContext } from '../components/public/embed'
import { renderWithProviders, resetStores } from '../test/render'

const payment = { status: 'pending', checkout_url: 'https://checkout.stripe.com/c/pay/cs_test', amount: 10,
  remaining_amount: 40, hold_expires_at: '2030-06-01T09:30:00Z' } as never

beforeEach(() => { resetStores() })

describe('the booking widget inside a salon site', () => {
  it('keeps the Xtrix mark but drops the way into the visitor account', () => {
    renderWithProviders(<EmbedContext.Provider value><PublicShell title="Online booking">form</PublicShell></EmbedContext.Provider>)
    expect(screen.getByText('Xtrix')).toBeInTheDocument()
    expect(screen.getByText('form')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'My account' })).not.toBeInTheDocument()
  })

  it('opens the payment in a new tab: a checkout page does not run inside an iframe', () => {
    renderWithProviders(<EmbedContext.Provider value><DepositStep payment={payment} timezone="UTC" currency="EUR" /></EmbedContext.Provider>)
    const pay = screen.getByRole('link', { name: 'Pay deposit' })
    expect(pay).toHaveAttribute('target', '_blank')
    expect(pay).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('stays as it was on the booking page itself', () => {
    renderWithProviders(<><PublicShell title="Online booking">form</PublicShell><DepositStep payment={payment} timezone="UTC" currency="EUR" /></>)
    expect(screen.getByRole('link', { name: 'My account' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Pay deposit' })).not.toHaveAttribute('target')
  })
})

describe('the code to put on the salon site', () => {
  it('points an iframe at the widget address and copies it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderWithProviders(<BookingEmbedCode slug="linia" salonName="Linia" />)
    const code = screen.getByRole('textbox', { name: 'Code for your website' }) as HTMLTextAreaElement
    expect(code.value).toBe(`<iframe src="${window.location.origin}/embed/booking/linia" title="Linia — online booking" `
      + 'style="width:100%;min-height:760px;border:0" loading="lazy"></iframe>')
    await userEvent.click(screen.getByRole('button', { name: 'Copy code' }))
    expect(writeText).toHaveBeenCalledWith(code.value)
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument()
  })
})
