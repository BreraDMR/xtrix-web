import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent, screen } from '@testing-library/react'
import api from '../api/client'
import EditEmployeeSalaryModal from '../components/EditEmployeeSalaryModal'
import ImportClientsModal from '../components/ImportClientsModal'
import SalaryAdjustmentModal from '../components/SalaryAdjustmentModal'
import SalaryPaymentModal from '../components/SalaryPaymentModal'
import { useLocaleStore } from '../store/localeStore'
import { renderWithProviders, routes } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

// The old hand-made overlays had no dialog role, no name and no Escape (W11); they use the shared Modal now.
describe('salary and import dialogs', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockImplementation(routes({ '/payroll/adjustment-templates': [] }))
    useLocaleStore.setState({ locale: 'en' })
  })

  it.each([
    ['Record Payment', (onClose: () => void) => <SalaryPaymentModal isOpen onClose={onClose} employeeId={7} salaryId={3} remainingAmount={500} />],
    ['Add Adjustment', (onClose: () => void) => <SalaryAdjustmentModal isOpen onClose={onClose} employeeId={7} salaryId={3} />],
    ['Edit Salary', (onClose: () => void) => <EditEmployeeSalaryModal isOpen onClose={onClose} employeeId={7} currentBaseSalary={1000} currentCommissionPercentage={10} />],
    ['Import Clients from Excel', (onClose: () => void) => <ImportClientsModal isOpen onClose={onClose} />],
  ])('%s is a named dialog that closes with Escape', async (title, ui) => {
    const onClose = vi.fn()
    renderWithProviders(ui(onClose))
    const dialog = screen.getByRole('dialog', { name: title })
    expect(dialog.tagName).toBe('DIALOG')
    fireEvent(dialog, new Event('cancel', { cancelable: true, bubbles: true }))
    expect(onClose).toHaveBeenCalled()
  })
})
