

import type { jsPDF as PdfDoc } from 'jspdf'
// jspdf, xlsx and html2canvas are large; they load only when someone exports (W12).
import { cellText, type ExportColumn } from './columns'

export type { ExportColumn }

// the print window and the PDF have no access to the theme tokens, so this is the light --workspace-accent
const PRINT_ACCENT = '#8b45dd'
const PRINT_ACCENT_RGB = [1, 3, 5].map(at => parseInt(PRINT_ACCENT.slice(at, at + 2), 16)) as [number, number, number]

export type ExportFormat = 'pdf' | 'excel' | 'csv' | 'print'

export type ExportPreferences = Partial<Pick<ExportOptions<unknown>, 'format'>>

export interface ExportOptions<T> {
  data: T[]
  columns: ExportColumn<T>[]
  filename: string
  title?: string
  format: ExportFormat
  includeCharts?: boolean
  chartSelectors?: string[]
}


export async function exportToPDF<T extends object>(
  options: ExportOptions<T>
): Promise<void> {
  const { data, columns, filename, title } = options
  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')])
  const doc = new jsPDF()

  if (title) {
    doc.setFontSize(18)
    doc.text(title, 14, 22)
    doc.setFontSize(10)
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30)
  }

  const tableData = data.map((row) =>
    columns.map((col) => {
      const text = cellText(row, col)
      return typeof text === 'string' ? text : String(text ?? '')
    })
  )

  const headers = columns.map((col) => col.label)
  const colWidths = columns.map((col) => col.width || 40)

  autoTable(doc, {
    head: [headers],
    body: tableData,
    startY: title ? 35 : 20,
    styles: { fontSize: 8 },
    headStyles: { fillColor: PRINT_ACCENT_RGB, textColor: 255 },
    columnStyles: columns.reduce((acc, _, idx) => {
      acc[idx] = { cellWidth: colWidths[idx] }
      return acc
    }, {} as Record<number, { cellWidth: number }>),
  })

  if (options.includeCharts && options.chartSelectors) {
    // jspdf-autotable sticks this onto the doc, its typings don't declare it
    let currentY = (doc as PdfDoc & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 20

    for (const selector of options.chartSelectors) {
      const element = document.querySelector(selector) as HTMLElement
      if (element) {
        try {
          const { default: html2canvas } = await import('html2canvas')
    const canvas = await html2canvas(element, {
            backgroundColor: '#ffffff',
            scale: 2,
          })
          const imgData = canvas.toDataURL('image/png')
          const imgWidth = 180
          const imgHeight = (canvas.height * imgWidth) / canvas.width

          if (currentY + imgHeight > 280) {
            doc.addPage()
            currentY = 20
          }

          doc.addImage(imgData, 'PNG', 14, currentY, imgWidth, imgHeight)
          currentY += imgHeight + 10
        } catch (error) {
          console.error('Error exporting chart:', error)
        }
      }
    }
  }

  doc.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`)
}


export async function exportToExcel<T extends object>(
  options: ExportOptions<T>
): Promise<void> {
  const { data, columns, filename } = options
  const XLSX = await import('xlsx')

  const worksheetData: unknown[][] = []

  worksheetData.push(columns.map((col) => col.label))

  data.forEach((row) => {
    worksheetData.push(
      columns.map((col) => cellText(row, col) ?? '')
    )
  })

  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.aoa_to_sheet(worksheetData)

  ws['!cols'] = columns.map((col) => ({ wch: col.width || 15 }))

  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')

  XLSX.writeFile(wb, filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`)
}


export async function exportChartToImage(
  selector: string,
  filename: string,
  format: 'png' | 'jpg' = 'png'
): Promise<void> {
  const element = document.querySelector(selector) as HTMLElement
  if (!element) {
    console.error('Chart element not found:', selector)
    return
  }

  try {
    const { default: html2canvas } = await import('html2canvas')
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2,
    })

    const dataUrl = canvas.toDataURL(`image/${format}`)
    const link = document.createElement('a')
    link.download = filename.endsWith(`.${format}`) ? filename : `${filename}.${format}`
    link.href = dataUrl
    link.click()
  } catch (error) {
    console.error('Error exporting chart:', error)
    throw error
  }
}


export function printElement(selector?: string): void {
  const element = selector ? document.querySelector(selector) : document.body

  if (!element) {
    window.print()
    return
  }

  const printWindow = window.open('', '_blank')
  if (!printWindow) {
    window.print()
    return
  }

  printWindow.document.write(`
    <html>
      <head>
        <title>Print</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: ${PRINT_ACCENT}; color: white; }
        </style>
      </head>
      <body>
        ${element.innerHTML}
      </body>
    </html>
  `)

  printWindow.document.close()
  printWindow.focus()
  setTimeout(() => {
    printWindow.print()
    printWindow.close()
  }, 250)
}


export async function exportData<T extends object>(
  options: ExportOptions<T>
): Promise<void> {
  switch (options.format) {
    case 'pdf':
      await exportToPDF(options)
      break
    case 'excel':
      await exportToExcel(options)
      break
    case 'csv': {
      const { exportTableToCSV } = await import('./table')
      exportTableToCSV(options.data, options.columns, options.filename)
      break
    }
    case 'print':
      printElement()
      break
    default:
      throw new Error(`Unsupported format: ${options.format}`)
  }
}


export function getExportPreferences(): ExportPreferences {
  try {
    const saved = localStorage.getItem('export_preferences')
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}


export function saveExportPreferences(preferences: ExportPreferences): void {
  try {
    localStorage.setItem('export_preferences', JSON.stringify(preferences))
  } catch {
  }
}
