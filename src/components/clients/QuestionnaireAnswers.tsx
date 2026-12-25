import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorStatus } from '../../api/errors'
import { INTL_LOCALE } from '../booking/intl'
import FormError from '../FormError'
import LoadingSpinner from '../LoadingSpinner'
import QuestionnaireLink from './QuestionnaireLink'
import { useTranslation } from '../../hooks/useTranslation'
import type { QuestionnaireAnswersOut, QuestionnaireAttachmentOut, QuestionnaireField } from '../../api/types'
import QuestionnaireFiles from './QuestionnaireFiles'
import { signatureSource } from '../../utils/signature'

interface QuestionnaireAnswersProps {
  visitId: number
  serviceId?: number | null
}

function optionLabel(field: Extract<QuestionnaireField, { options: unknown }>, value: string): string {
  return field.options.find((option) => option.value === value)?.label ?? value
}

function answerText(field: QuestionnaireField, value: unknown, yes: string, no: string, blank: string): string {
  switch (field.type) {
    case 'text':
    case 'long_text':
      return typeof value === 'string' && value ? value : blank
    case 'single_choice':
      return typeof value === 'string' && value ? optionLabel(field, value) : blank
    case 'multi_choice':
      return Array.isArray(value) && value.length > 0
        ? value
            .filter((item): item is string => typeof item === 'string')
            .map((item) => optionLabel(field, item))
            .join(', ') || blank
        : blank
    case 'boolean':
      return value === true ? yes : value === false ? no : blank
    case 'signature':
      return blank
  }
}

export default function QuestionnaireAnswers({ visitId, serviceId }: QuestionnaireAnswersProps) {
  const { t, locale } = useTranslation()
  const [pdfBusy, setPdfBusy] = useState(false)
  const [pdfFailed, setPdfFailed] = useState(false)

  // the PDF comes from the API with the staff session, so it is fetched and handed to the browser
  const downloadPdf = async () => {
    setPdfFailed(false)
    setPdfBusy(true)
    try {
      const { data } = await api.get(`/visits/${visitId}/questionnaire/pdf`, { responseType: 'blob' })
      const url = URL.createObjectURL(data as Blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `questionnaire-visit-${visitId}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch {
      setPdfFailed(true)
    } finally {
      setPdfBusy(false)
    }
  }

  // null - the guest has not answered yet (R4: an empty answer, no longer a 404)
  const { data, isLoading, isError, error, refetch } = useQuery<QuestionnaireAnswersOut | null>({
    queryKey: ['visit-questionnaire', visitId],
    queryFn: async () => {
      const { data } = await api.get<QuestionnaireAnswersOut | null>(`/visits/${visitId}/questionnaire`)
      return data
    },
    retry: false,
  })
  // the files a guest attached: the client's page shows them only for past visits, and before the visit is when
  // the master needs them
  const files = useQuery<QuestionnaireAttachmentOut[]>({
    queryKey: ['visit-attachments', visitId],
    queryFn: async () => (await api.get<QuestionnaireAttachmentOut[]>(`/visits/${visitId}/questionnaire/attachments`)).data,
    enabled: !!data,
    retry: false,
  })

  if (isLoading) {
    return (
      <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
        <LoadingSpinner size="sm" />
      </div>
    )
  }

  if (isError) {
    const status = apiErrorStatus(error)
    // the guest has not answered yet (or the service has no questionnaire): offer a link
    if (status === 404) return <QuestionnaireLink visitId={visitId} serviceId={serviceId} />
    if (status === 403) {
      return (
        <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('questionnaireAnswers.title')}
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t('questionnaireAnswers.noAccess')}
          </p>
        </div>
      )
    }
    return (
      <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {t('questionnaireAnswers.title')}
        </h3>
        <FormError message={t('questionnaireAnswers.loadError')} />
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-2 rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-900"
        >
          {t('common.retry')}
        </button>
      </div>
    )
  }

  if (!data) return <QuestionnaireLink visitId={visitId} serviceId={serviceId} />

  return (
    <section className="border-t border-gray-200 pt-4 dark:border-gray-700">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">{data.name}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {t('questionnaireAnswers.version')} {data.version}
          <span className="mx-1.5">·</span>
          {t('questionnaireAnswers.submittedAt')}{' '}
          {new Date(data.submitted_at).toLocaleString(INTL_LOCALE[locale])}
          <span className="mx-1.5">·</span>
          <button
            type="button"
            onClick={() => void downloadPdf()}
            disabled={pdfBusy}
            className="text-[var(--workspace-accent)] underline disabled:opacity-60"
          >
            {t('questionnaireAnswers.downloadPdf')}
          </button>
        </p>
      </div>
      {pdfFailed && (
        <p role="alert" className="mt-1 text-sm text-[var(--tint-red-ink)]">{t('questionnaireAnswers.pdfError')}</p>
      )}
      {data.description && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{data.description}</p>
      )}

      <dl className="mt-3 divide-y divide-gray-100 text-sm dark:divide-gray-700">
        {data.fields.map((field) => (
          <div key={field.key} className="py-2">
            <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">{field.label}</dt>
            <dd className="mt-0.5 whitespace-pre-wrap break-words text-gray-900 dark:text-gray-100">
              {field.type === 'signature' && signatureSource(data.answers[field.key]) ? (
                <img
                  src={signatureSource(data.answers[field.key]) ?? undefined}
                  alt={t('questionnaireAnswers.signatureAlt').replace('{label}', field.label)}
                  className="h-auto max-h-32 w-full max-w-xs rounded-md border border-gray-200 bg-white dark:border-gray-700"
                />
              ) : answerText(
                field,
                data.answers[field.key],
                t('questionnairePage.yes'),
                t('questionnairePage.no'),
                '—',
              )}
            </dd>
          </div>
        ))}
      </dl>
      {Array.isArray(files.data) && files.data.length > 0 && (
        <div className="mt-3">
          <h4 className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">{t('clientWorkspace.attachments')}</h4>
          <QuestionnaireFiles files={files.data} />
        </div>
      )}
    </section>
  )
}
