import { fetchAllServices } from '../api/services'
import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { LuClipboardList } from 'react-icons/lu'
import api from '../api/client'
import { apiErrorStatus } from '../api/errors'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import QueryError from '../components/QueryError'
import TemplateEditor from '../components/questionnaires/TemplateEditor'
import { useMyPermissions } from '../hooks/useMyPermissions'
import { useTranslation } from '../hooks/useTranslation'
import { useAuthStore } from '../store/authStore'
import type { QuestionnaireTemplateOut, ServiceOut } from '../api/types'
import Button from '../ui/Button'
import StatusBadge from '../ui/StatusBadge'

type EditorState = QuestionnaireTemplateOut | 'new' | null

export default function Questionnaires() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [editor, setEditor] = useState<EditorState>(null)
  const { user } = useAuthStore()
  // W60: staff reach this screen through a role; "settings: view" reads the templates, only "edit" changes them
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const myPermissions = useMyPermissions(user?.id, isStaff).data
  const canEdit = !isStaff || myPermissions?.sections.settings === 'edit'

  const questionnaires = useQuery<QuestionnaireTemplateOut[]>({
    queryKey: ['questionnaires'],
    queryFn: async () => {
      const { data } = await api.get('/businesses/me/questionnaires/')
      return Array.isArray(data) ? data : []
    },
    retry: false,
  })

  const services = useQuery<ServiceOut[]>({
    queryKey: ['services'],
    queryFn: ({ signal }) => fetchAllServices(signal),
  })

  const serviceName = (id: number | null | undefined) => {
    if (id === null || id === undefined) return t('questionnaires.noService')
    return services.data?.find((service) => service.id === id)?.name ?? `#${id}`
  }

  const items = questionnaires.data ?? []

  if (questionnaires.isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (questionnaires.isError) {
    const status = apiErrorStatus(questionnaires.error)
    if (status === 404 || status === 403) {
      return (
        <div className="rounded-lg border border-[color-mix(in_srgb,var(--tint-amber-ink)_30%,transparent)] bg-[var(--tint-amber)] p-6 text-[var(--tint-amber-ink)]">
          {status === 404 ? t('questionnaires.businessRequired') : t('questionnaires.noAccess')}
        </div>
      )
    }
    return <QueryError retry={questionnaires.refetch} />
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">{t('questionnaires.title')}</h1>
        {editor === null && canEdit && (
          <Button
            onClick={() => setEditor('new')}
          >
            {t('questionnaires.new')}
          </Button>
        )}
      </div>

      {editor !== null && services.isError && <QueryError retry={services.refetch} />}
      {editor !== null && services.isLoading && <LoadingSpinner />}
      {editor !== null ? (!services.isError && !services.isLoading && (
        <div className="ui-card rounded-lg p-6">
          <TemplateEditor
            key={editor === 'new' ? 'new' : editor.id}
            template={editor === 'new' ? undefined : editor}
            services={services.data ?? []}
            onChanged={() => {
              void queryClient.invalidateQueries({ queryKey: ['questionnaires'] })
              // publishing or rebinding changes which visits offer a link
              void queryClient.invalidateQueries({ queryKey: ['questionnaire-availability'] })
            }}
            onClose={() => setEditor(null)}
          />
        </div>
      )) : items.length === 0 ? (
        <div className="ui-card rounded-lg">
          <EmptyState
            icon={<LuClipboardList className="h-10 w-10" />}
            title={t('questionnaires.emptyTitle')}
            description={t('questionnaires.emptyDescription')}
            action={canEdit ? (
              <Button
                onClick={() => setEditor('new')}
              >
                {t('questionnaires.new')}
              </Button>
            ) : undefined}
          />
        </div>
      ) : (
        <div className="ui-card overflow-hidden rounded-lg">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                    {t('questionnaireEditor.name')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                    {t('questionnaires.fieldsCount')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                    {t('questionnaires.service')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                    {t('questionnaires.status')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                    {t('questionnaires.updated')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                    {t('common.actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
                {items.map((template) => (
                  <tr key={template.id} className="hover:bg-gray-50 dark:hover:bg-gray-900">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                      {template.name}
                      {template.description && (
                        <p
                          className="mt-1 max-w-md text-xs font-normal text-gray-500 line-clamp-2 dark:text-gray-400"
                          title={template.description}
                        >
                          {template.description}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {template.fields.length}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {serviceName(template.service_id)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {template.published_version !== null && template.published_version !== undefined ? (
                        <StatusBadge tone="success" className="px-2 py-1 font-semibold">
                          {t('questionnaires.publishedVersion')} {template.published_version}
                        </StatusBadge>
                      ) : (
                        <StatusBadge tone="warning" className="px-2 py-1 font-semibold">
                          {t('questionnaires.draftOnly')}
                        </StatusBadge>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {new Date(template.updated_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {canEdit && (
                        <button onClick={() => setEditor(template)} className="text-[var(--workspace-accent)] hover:text-[var(--workspace-accent-hover)]">
                          {t('common.edit')}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
