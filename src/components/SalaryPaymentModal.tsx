import { useState, useId, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from '../hooks/useTranslation'
import api from '../api/client'
import FormError from './FormError'
import { apiErrorMessage } from '../api/errors'
import { formatCurrency } from '../utils/currency'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import { dayNoon, today } from '../utils/dates'
import type { SalaryPaymentCreate } from '../api/types'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

interface SalaryPaymentModalProps {
  isOpen: boolean
  onClose: () => void
  employeeId: number
  salaryId: number
  remainingAmount: number
}

export default function SalaryPaymentModal({
  isOpen,
  onClose,
  employeeId,
  salaryId,
  remainingAmount,
}: SalaryPaymentModalProps) {
  const fid = useId()
  const { t } = useTranslation()
  const currency = useBusinessCurrency()
  const queryClient = useQueryClient()
  const [amount, setAmount] = useState<string>('')
  const [paymentDate, setPaymentDate] = useState<string>(
    today()
  )
  const [paymentMethod, setPaymentMethod] = useState<SalaryPaymentCreate['payment_method']>('cash')
  const [status, setStatus] = useState<SalaryPaymentCreate['status']>('completed')
  const [notes, setNotes] = useState<string>('')
  const [error, setError] = useState('')

  const sending = useRef(false)
  const createMutation = useMutation({
    mutationFn: async (data: {
      amount: number
      payment_date: string
      payment_method: string
      status: string
      notes?: string
    }) => {
      const { data: result } = await api.post(
        `/employees/${employeeId}/salary/${salaryId}/payments`,
        data
      )
      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee-salary-current', employeeId] })
      queryClient.invalidateQueries({ queryKey: ['employee-salary-history', employeeId] })
      queryClient.invalidateQueries({ queryKey: ['employee-salary-detail', employeeId, salaryId] })
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      handleClose()
    },
    onError: (err) => setError(apiErrorMessage(err, t('common.error_saving'))),
  })

  const handleClose = () => {
    setAmount('')
    setPaymentDate(today())
    setPaymentMethod('cash')
    setStatus('completed')
    setNotes('')
    setError('')
    onClose()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // two clicks in one tick arrive before the button is disabled, and each would pay
    if (sending.current) return
    const numAmount = parseFloat(amount)
    setError('')
    if (isNaN(numAmount) || numAmount <= 0) {
      setError(t('salary.invalidAmount'))
      return
    }

    if (numAmount > remainingAmount) {
      setError(t('salary.exceedsRemaining'))
      return
    }

    sending.current = true
    createMutation.mutate({
      amount: numAmount,
      payment_date: dayNoon(paymentDate),
      payment_method: paymentMethod,
      status,
      notes: notes.trim() || undefined,
    }, { onSettled: () => { sending.current = false } })
  }

  if (!isOpen) return null

  return (
    <Modal title={t('salary.recordPayment')} onClose={handleClose} busy={createMutation.isPending}>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div role="alert"><FormError message={error} /></div>}
          <div className="bg-[var(--workspace-accent-soft)] border border-[var(--workspace-accent-line)] rounded-lg p-3">
            <p className="text-sm text-[var(--workspace-accent-ink)]">
              {t('salary.remainingAmount')}:{' '}
              <span className="font-semibold">{formatCurrency(remainingAmount, currency)}</span>
            </p>
          </div>

          <div>
            <label htmlFor={`${fid}-amount`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
              {t('salary.amount')}
            </label>
            <input id={`${fid}-amount`}
              type="number"
              step="0.01"
              min="0"
              max={remainingAmount}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label htmlFor={`${fid}-paymentDate`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
              {t('salary.paymentDate')}
            </label>
            <input id={`${fid}-paymentDate`}
              type="date"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
              required
            />
          </div>

          <div>
            <label htmlFor={`${fid}-paymentMethod`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
              {t('salary.paymentMethod')}
            </label>
            <select id={`${fid}-paymentMethod`}
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as SalaryPaymentCreate['payment_method'])}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
              required
            >
              <option value="cash">{t('finance.payment_cash')}</option>
              <option value="card">{t('finance.payment_card')}</option>
              <option value="transfer">{t('salary.transfer')}</option>
              <option value="other">{t('finance.payment_other')}</option>
            </select>
          </div>

          <div>
            <label htmlFor={`${fid}-status`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
              {t('salary.status')}
            </label>
            <select id={`${fid}-status`}
              value={status}
              onChange={(e) => setStatus(e.target.value as SalaryPaymentCreate['status'])}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
              required
            >
              <option value="completed">{t('salary.completed')}</option>
              <option value="pending">{t('salary.pending')}</option>
              <option value="failed">{t('salary.failed')}</option>
            </select>
          </div>

          <div>
            <label htmlFor={`${fid}-notes`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
              {t('salary.notes')}
            </label>
            <textarea id={`${fid}-notes`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
              rows={3}
              placeholder={t('salary.paymentNotes')}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="secondary"
              type="button"
              onClick={handleClose}
              disabled={createMutation.isPending}
            >
              {t('common.cancel')}
            </Button>
            <Button
              variant="primary"
              type="submit"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending
                ? (t('common.saving'))
                : t('common.save')}
            </Button>
          </div>
        </form>
    </Modal>
  )
}
