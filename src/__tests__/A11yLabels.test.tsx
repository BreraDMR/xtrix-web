import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import BusinessForm from '../components/BusinessForm'
import EditEmployeeSalaryModal from '../components/EditEmployeeSalaryModal'
import SalaryAdjustmentModal from '../components/SalaryAdjustmentModal'
import SalaryPaymentModal from '../components/SalaryPaymentModal'
import Loyalty from '../pages/Loyalty'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

// A field a screen reader reads as "edit text, blank" can't be filled in (W11): every visible control is named.
function nameOf(el: HTMLElement): string {
  const labelled = (el.getAttribute('aria-labelledby') ?? '').split(/\s+/).filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent ?? '').join(' ')
  const labels = Array.from((el as HTMLInputElement).labels ?? []).map((label) => label.textContent ?? '').join(' ')
  return [el.getAttribute('aria-label'), labelled, labels, el.getAttribute('title')].join(' ').trim()
}

function unnamed(scope: ParentNode = document.body) {
  return Array.from(scope.querySelectorAll<HTMLElement>('input, select, textarea'))
    .filter((el) => (el as HTMLInputElement).type !== 'hidden' && !nameOf(el))
    .map((el) => el.outerHTML.slice(0, 120))
}

describe('form fields have names', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': { id: 1, currency: 'EUR' }, '/payroll/adjustment-templates': [] }))
  })

  it('in the business form', async () => {
    renderWithProviders(<BusinessForm onSuccess={vi.fn()} onCancel={vi.fn()} />)
    await screen.findAllByRole('combobox')
    expect(unnamed()).toEqual([])
  })

  it.each([
    ['salary payment', () => <SalaryPaymentModal isOpen onClose={vi.fn()} employeeId={2} salaryId={5} remainingAmount={100} />],
    ['salary adjustment', () => <SalaryAdjustmentModal isOpen onClose={vi.fn()} employeeId={2} salaryId={5} />],
    ['salary edit', () => <EditEmployeeSalaryModal isOpen onClose={vi.fn()} employeeId={2} currentBaseSalary={1000} currentCommissionPercentage={10} />],
  ])('in the %s dialog', async (_name, ui) => {
    renderWithProviders(ui())
    await screen.findByRole('dialog')
    expect(unnamed(screen.getByRole('dialog'))).toEqual([])
  })

  it('in the loyalty program form', async () => {
    renderWithProviders(<Loyalty />)
    await userEvent.click(await screen.findByRole('button', { name: 'Create Program' }))
    expect(unnamed(screen.getByRole('dialog'))).toEqual([])
  })
})
