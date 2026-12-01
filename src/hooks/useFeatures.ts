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
