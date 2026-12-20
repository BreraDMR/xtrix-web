import { useQuery } from '@tanstack/react-query'
import api from '../api/client'
import { apiErrorStatus } from '../api/errors'
import type { FeatureStateOut } from '../api/types'

export const FEATURES_KEY = ['business-features']

// The salon's feature switches (registry in xtrix-api app/api/core/features.py).
// null = no salon (404): nothing is switched off then, the API lets such users through too.
export function useFeatures(enabled = true) {
  return useQuery<FeatureStateOut[] | null>({
    queryKey: FEATURES_KEY,
    queryFn: async () => {
      try {
        const { data } = await api.get<FeatureStateOut[]>('/businesses/me/features')
        return data
      } catch (error) {
        if (apiErrorStatus(error) === 404) return null
        throw error
      }
    },
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

// Screens stay while the switches are unknown or failed to load - the API still stops a switched-off feature.
export function featureIsOn(features: FeatureStateOut[] | null | undefined, key: string) {
  if (!Array.isArray(features)) return true
  return features.find(feature => feature.key === key)?.enabled ?? true
}

// One switch for a screen part: hide it instead of letting it run into the API's 403.
export function useFeatureOn(key: string) {
  const { data } = useFeatures()
  return featureIsOn(data, key)
}

// Off by default and rarely wanted, so salons that don't have them on never see them mentioned.
export const QUIET_FEATURES = ['group_classes']

// For quiet features it's the other way round: nothing shows until the API says it is on.
export function useQuietFeatureOn(key: string) {
  const { data } = useFeatures()
  return data?.find(feature => feature.key === key)?.enabled === true
}
