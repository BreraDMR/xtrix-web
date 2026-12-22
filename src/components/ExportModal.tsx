import { useState, useEffect, useId } from 'react'
import { useWorkspaceAccessContext } from '../hooks/useWorkspaceAccess'
import { LuDownload, LuPrinter } from 'react-icons/lu'
import { useTranslation } from '../hooks/useTranslation'
import FormError from './FormError'
import Modal from '../ui/Modal'
import { exportData, exportChartToImage, ExportFormat, ExportOptions, type ExportColumn } from '../utils/export'
import { getExportPreferences, saveExportPreferences } from '../utils/export'
import Button from '../ui/Button'

interface ExportModalProps<T extends object> {
  isOpen: boolean
  onClose: () => void
  data: T[]
  loadData?: () => Promise<T[]>
  totalItems?: number
  columns: ExportColumn<T>[]
  filename: string
  title?: string
  reportTypes?: string[]
  includeCharts?: boolean
  chartSelectors?: string[]
  onExportStart?: () => void
  onExportComplete?: () => void
}

export default function ExportModal<T extends object>({
  isOpen,
  onClose,
  data,
  loadData,
  totalItems,
  columns,
  filename,
  title,
  reportTypes,
  includeCharts = false,
  chartSelectors = [],
  onExportStart,
  onExportComplete,
}: ExportModalProps<T>) {
  const { t } = useTranslation()
  const formId = useId()
  const access = useWorkspaceAccessContext()
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('pdf')
  const [selectedReportType, setSelectedReportType] = useState<string | null>(
    reportTypes?.[0] || null
  )
  const [isExporting, setIsExporting] = useState(false)
  const [exportError, setExportError] = useState('')
  const [includeChartsOption, setIncludeChartsOption] = useState(includeCharts)

  useEffect(() => {
    if (isOpen) {
      const prefs = getExportPreferences()
      if (prefs.format) setSelectedFormat(prefs.format)
    }
  }, [isOpen])

  const handleExport = async () => {
    if (data.length === 0 || (access !== undefined && !access?.can_export)) return

    setIsExporting(true)
    setExportError('')
    onExportStart?.()

    try {
      const options: ExportOptions<T> = {
        data: loadData ? await loadData() : data,
        columns,
        filename: `${filename}-${selectedFormat}`,
        title: title || selectedReportType || undefined,
        format: selectedFormat,
        includeCharts: includeChartsOption && chartSelectors.length > 0,
        chartSelectors: includeChartsOption ? chartSelectors : undefined,
      }

      saveExportPreferences({ format: selectedFormat })

      await exportData(options)

      if (includeChartsOption && chartSelectors.length > 0 && selectedFormat !== 'pdf') {
        for (const selector of chartSelectors) {
          await exportChartToImage(selector, `${filename}-chart-${Date.now()}`, 'png')
        }
      }

      onExportComplete?.()
      onClose()
    } catch (error) {
      console.error('Export error:', error)
      setExportError(t('export.error'))
    } finally {
      setIsExporting(false)
    }
  }


  if (!isOpen || (access !== undefined && !access?.can_export)) return null

  return (
    <Modal title={t('export.title')} onClose={onClose} busy={isExporting}>
        <div className="p-6 space-y-6">
          {exportError && <div role="alert"><FormError message={exportError} /></div>}
          {reportTypes && reportTypes.length > 1 && (
            <div>
              <label htmlFor={`${formId}-type`} className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                {t('export.reportType')}
              </label>
              <select
                id={`${formId}-type`}
                value={selectedReportType || ''}
                onChange={(e) => setSelectedReportType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600"
                disabled={isExporting}
              >
                {reportTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          )}

          {}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
              {t('export.format')}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectedFormat('pdf')}
                disabled={isExporting}
                className={`p-3 border-2 rounded-lg text-center transition-all ${
                  selectedFormat === 'pdf'
                    ? 'border-purple-600 bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent-ink)]'
                    : 'border-gray-300 hover:border-gray-400'
                } ${isExporting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="font-medium">PDF</div>
                <div className="text-xs text-gray-500 mt-1 dark:text-gray-400">{t('export.formatDocument')}</div>
              </button>
              <button
                onClick={() => setSelectedFormat('excel')}
                disabled={isExporting}
                className={`p-3 border-2 rounded-lg text-center transition-all ${
                  selectedFormat === 'excel'
                    ? 'border-purple-600 bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent-ink)]'
                    : 'border-gray-300 hover:border-gray-400'
                } ${isExporting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="font-medium">Excel</div>
                <div className="text-xs text-gray-500 mt-1 dark:text-gray-400">{t('export.formatSpreadsheet')}</div>
              </button>
              <button
                onClick={() => setSelectedFormat('csv')}
                disabled={isExporting}
                className={`p-3 border-2 rounded-lg text-center transition-all ${
                  selectedFormat === 'csv'
                    ? 'border-purple-600 bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent-ink)]'
                    : 'border-gray-300 hover:border-gray-400'
                } ${isExporting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="font-medium">CSV</div>
                <div className="text-xs text-gray-500 mt-1 dark:text-gray-400">{t('export.formatText')}</div>
              </button>
              <button
                onClick={() => setSelectedFormat('print')}
                disabled={isExporting}
                className={`p-3 border-2 rounded-lg text-center transition-all ${
                  selectedFormat === 'print'
                    ? 'border-purple-600 bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent-ink)]'
                    : 'border-gray-300 hover:border-gray-400'
                } ${isExporting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <LuPrinter className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs text-gray-500 dark:text-gray-400">{t('export.formatPrint')}</div>
              </button>
            </div>
          </div>

          {}
          {chartSelectors.length > 0 && (
            <div className="flex items-center">
              <input
                type="checkbox"
                id={`${formId}-charts`}
                checked={includeChartsOption}
                onChange={(e) => setIncludeChartsOption(e.target.checked)}
                disabled={isExporting || selectedFormat === 'print'}
                className="w-4 h-4 text-[var(--workspace-accent)] border-gray-300 rounded focus:ring-purple-500 dark:border-gray-600"
              />
              <label htmlFor={`${formId}-charts`} className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                {t('export.includeCharts')}
              </label>
            </div>
          )}

          {}
          <div className="bg-[var(--workspace-accent-soft)] border border-[var(--workspace-accent-line)] rounded-lg p-3 text-sm text-[var(--workspace-accent-ink)]">
            <div className="font-medium mb-1">{t('export.itemsCount')}:</div>
            <div>{totalItems ?? data.length} {t('export.items')}</div>
          </div>
        </div>

        {}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
          <button
            onClick={onClose}
            disabled={isExporting}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-900"
          >
            {t('common.cancel')}
          </button>
          <Button
            onClick={handleExport}
            disabled={isExporting || data.length === 0}
          >
            {isExporting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                {t('export.exporting')}
              </>
            ) : (
              <>
                <LuDownload className="w-4 h-4" />
                {selectedFormat === 'print' ? t('export.print') : t('export.export')}
              </>
            )}
          </Button>
        </div>
    </Modal>
  )
}
