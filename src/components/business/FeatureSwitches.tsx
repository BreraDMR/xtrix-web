import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { FeatureStateOut } from '../../api/types'
import { FEATURES_KEY, QUIET_FEATURES, useFeatures } from '../../hooks/useFeatures'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import { useAuthStore } from '../../store/authStore'
import LoadingSpinner from '../LoadingSpinner'
import QueryError from '../QueryError'

// Same rule as the API: everyone in the salon sees the switches, the owner flips them - and staff whose role gives
// "settings: edit" (W66), who get them on the services page (`staffCanSwitch`).
export default function FeatureSwitches({ staffCanSwitch = false }: { staffCanSwitch?: boolean }) {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const canSwitch = staffCanSwitch || user?.role === 'business_owner' || user?.role === 'admin'
  const queryClient = useQueryClient()
  const query = useFeatures()
  // a feature the API knows before this screen does still shows, under its key
  const listed = (query.data ?? []).filter(feature => feature.enabled || !QUIET_FEATURES.includes(feature.key))
  const name = (key: string) => t(`features.${key}` as TranslationKey, key)

  const toggle = useMutation({
    mutationFn: async ({ key, enabled }: { key: string; enabled: boolean }) =>
      (await api.put<FeatureStateOut>(`/businesses/me/features/${key}`, { enabled })).data,
    // the box flips at once and flips back if the API refuses
    onMutate: async ({ key, enabled }) => {
      await queryClient.cancelQueries({ queryKey: FEATURES_KEY })
      const before = queryClient.getQueryData<FeatureStateOut[] | null>(FEATURES_KEY)
      queryClient.setQueryData<FeatureStateOut[] | null>(FEATURES_KEY, list =>
        list?.map(feature => feature.key === key ? { ...feature, enabled } : feature) ?? list)
      return { before }
    },
    onError: (_error, _switch, context) => queryClient.setQueryData(FEATURES_KEY, context?.before),
    // a switch can change what depends on it - take the whole list again
    onSettled: () => queryClient.invalidateQueries({ queryKey: FEATURES_KEY }),
  })

  if (query.isLoading) return <div className="flex justify-center p-6"><LoadingSpinner /></div>
  if (query.isError) return <QueryError retry={() => query.refetch()} />

  return (
    <section aria-labelledby="features-title" className="ui-card rounded-lg p-6">
      <h2 id="features-title" className="text-lg font-semibold">{t('features.title')}</h2>
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">
        {t(canSwitch ? 'features.hint' : 'features.ownerOnly')}
      </p>
      <ul className="mt-4 divide-y divide-[var(--workspace-line)]">
        {listed.map(feature => (
          <li key={feature.key} className="flex items-start gap-3 py-3">
            <input
              id={`feature-${feature.key}`}
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={feature.enabled}
              disabled={!canSwitch || toggle.isPending}
              onChange={event => toggle.mutate({ key: feature.key, enabled: event.target.checked })}
              aria-describedby={`feature-${feature.key}-about`}
            />
            <div>
              <label htmlFor={`feature-${feature.key}`} className="font-medium text-[var(--workspace-ink)]">
                {name(feature.key)}
              </label>
              <p id={`feature-${feature.key}-about`} className="text-sm text-[var(--workspace-muted)]">
                {feature.requires?.length
                  ? t('features.requires').replace('{features}', feature.requires.map(name).join(', '))
                  : t(feature.enabled ? 'features.on' : 'features.off')}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {toggle.isError && (
        <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">
          {apiErrorMessage(toggle.error, t('features.saveError'))}
        </p>
      )}
    </section>
  )
}
