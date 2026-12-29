import { useContext } from 'react'
import { useLocaleStore, type Locale } from '../store/localeStore'
import { PageLocaleContext } from '../i18n/siteLanguages'
import type { TranslationKey } from '../i18n/translations'
import { translate } from '../i18n/runtime'

export function useTranslation() {
  const saved = useLocaleStore((state) => state.locale)
  // a page of the public site speaks the language of its address (XT-1216)
  const locale = useContext(PageLocaleContext) ?? saved

  const t = (key: TranslationKey, fallback?: string): string => {
    return translate(key, locale) || fallback || key
  }

  return { t, locale }
}

const SPECIALIST_TYPE_MAP: Record<string, TranslationKey> = {
  'massage': 'specialistType.massage',
  'cosmetologist': 'specialistType.cosmetologist',
  'barber': 'specialistType.barber',
  'hairdresser': 'specialistType.hairdresser',
  'esthetician': 'specialistType.esthetician',
  'nail_technician': 'specialistType.nailTechnician',
  'lash_technician': 'specialistType.lashTechnician',
  'makeup_artist': 'specialistType.makeupArtist',
  'pmu_artist': 'specialistType.pmuArtist',
  'depilation_specialist': 'specialistType.depilationSpecialist',
  'physiotherapist': 'specialistType.physiotherapist',
  'nutritionist': 'specialistType.nutritionist',
  'aromatherapist': 'specialistType.aromatherapist',
  'fitness_coach': 'specialistType.fitnessCoach',
  'yoga_instructor': 'specialistType.yogaInstructor',
  'psychologist': 'specialistType.psychologist',
  'psychotherapist': 'specialistType.psychotherapist',
  'therapist': 'specialistType.therapist',
  'dentist': 'specialistType.dentist',
  'dermatologist': 'specialistType.dermatologist',
  'doctor': 'specialistType.doctor',
  'cardiologist': 'specialistType.cardiologist',
  'neurologist': 'specialistType.neurologist',
  'orthopedist': 'specialistType.orthopedist',
  'gynecologist': 'specialistType.gynecologist',
  'urologist': 'specialistType.urologist',
  'ophthalmologist': 'specialistType.ophthalmologist',
  'endocrinologist': 'specialistType.endocrinologist',
  'pediatrician': 'specialistType.pediatrician',
  'surgeon': 'specialistType.surgeon',
  'oncologist': 'specialistType.oncologist',
}

export function getTranslatedSpecialistType(type: string, locale: Locale = 'en'): string {
  const key = SPECIALIST_TYPE_MAP[type]
  if (key) {
    return translate(key, locale) || type
  }
  return type.split('_').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')
}

