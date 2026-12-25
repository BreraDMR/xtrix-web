import { useState, useEffect, useId } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import LoadingSpinner from '../components/LoadingSpinner'
import { useTranslation, getTranslatedSpecialistType } from '../hooks/useTranslation'
import { useAuthStore } from '../store/authStore'
import { useLabels } from '../i18n/labels'
import Button from '../ui/Button'

interface SpecialistProfileData {
  id: number
  user_id: number
  specialist_type?: string
  specialist_category?: string
  specialization?: string
  experience_years?: number
  education?: string
  certifications?: string
  business_name?: string
  business_type?: string
  address?: string
  description?: string
  languages?: string
  is_verified: string
  verified_at?: string
  created_at: string
  updated_at: string
}


export default function SpecialistProfile() {
  const fid = useId()
  const { t, locale } = useTranslation()
  const labels = useLabels()
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<Partial<SpecialistProfileData>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { data: profile, isLoading } = useQuery<SpecialistProfileData>({
    queryKey: ['specialist-profile'],
    queryFn: async () => {
      const { data } = await api.get('/specialist-profiles/me')
      return data
    },
    enabled: user?.role === 'specialist',
  })

  useEffect(() => {
    if (profile) {
      setFormData(profile)
    }
  }, [profile])

  const handleSave = async () => {
    setLoading(true)
    setError('')

    try {
      await api.put('/specialist-profiles/me', formData)
      queryClient.invalidateQueries({ queryKey: ['specialist-profile'] })
      setIsEditing(false)
    } catch (err) {
      setError(apiErrorMessage(err, t('specialistProfile.saveError')))
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    if (profile) {
      setFormData(profile)
    }
    setIsEditing(false)
    setError('')
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div>
        <div className="bg-[var(--tint-amber)] border border-[color-mix(in_srgb,var(--tint-amber-ink)_30%,transparent)] rounded-lg p-4">
          <p className="text-[var(--tint-amber-ink)]">
            {t('specialistProfile.notFound')}
          </p>
        </div>
      </div>
    )
  }

  const isVerified = profile.is_verified === 'verified'
  const isPending = profile.is_verified === 'pending'

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="page-title">{t('specialistProfile.title')}</h1>
        {!isEditing && (
          <Button
            onClick={() => setIsEditing(true)}
          >
            {t('common.edit')}
          </Button>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-[var(--tint-red)] border border-[color-mix(in_srgb,var(--tint-red-ink)_30%,transparent)] text-[var(--tint-red-ink)] rounded-lg">
          {error}
        </div>
      )}

      {isPending && (
        <div className="mb-4 p-3 bg-[var(--tint-amber)] border border-[color-mix(in_srgb,var(--tint-amber-ink)_30%,transparent)] text-[var(--tint-amber-ink)] rounded-lg">
          {t('specialistProfile.verificationPending')}
        </div>
      )}

      {isVerified && (
        <div className="mb-4 p-3 bg-[var(--tint-green)] border border-[color-mix(in_srgb,var(--tint-green-ink)_30%,transparent)] text-[var(--tint-green-ink)] rounded-lg">
          {t('specialistProfile.verified')}
        </div>
      )}

      <div className="ui-card rounded-lg p-6 space-y-6">
        {}
        <div>
          <h2 className="text-lg font-semibold mb-4">{t('specialistProfile.basicInfo')}</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${fid}-specialistType`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.specialistType')}
              </label>
              {isEditing ? (
                <input id={`${fid}-specialistType`}
                  type="text"
                  value={formData.specialist_type || ''}
                  disabled
                  className="w-full px-3 py-2 border rounded-md bg-gray-50 dark:bg-gray-900"
                />
              ) : (
                <p className="text-gray-900 dark:text-gray-100">
                  {formData.specialist_type
                    ? getTranslatedSpecialistType(formData.specialist_type, locale)
                    : '-'}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.category')}
              </label>
              <p className="text-gray-900 dark:text-gray-100">
                {formData.specialist_category
                  ? labels.specialistCategory(formData.specialist_category)
                  : '-'}
              </p>
            </div>
          </div>
        </div>

        {}
        <div>
          <h2 id={`${fid}-specialization`} className="text-lg font-semibold mb-4">{t('specialistProfile.specialization')}</h2>
          {isEditing ? (
            <textarea
              aria-labelledby={`${fid}-specialization`}
              value={formData.specialization || ''}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border rounded-md"
              placeholder={t('specialistProfile.specializationPlaceholder')}
            />
          ) : (
            <p className="text-gray-900 dark:text-gray-100">{formData.specialization || '-'}</p>
          )}
        </div>

        {}
        <div>
          <h2 className="text-lg font-semibold mb-4">{t('specialistProfile.experience')}</h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor={`${fid}-experienceYears`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.experienceYears')}
              </label>
              {isEditing ? (
                <input id={`${fid}-experienceYears`}
                  type="number"
                  min="0"
                  max="100"
                  value={formData.experience_years || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      experience_years: e.target.value ? parseInt(e.target.value) : undefined,
                    })
                  }
                  className="w-full px-3 py-2 border rounded-md"
                />
              ) : (
                <p className="text-gray-900 dark:text-gray-100">
                  {formData.experience_years ? `${formData.experience_years} ${t('specialistProfile.years')}` : '-'}
                </p>
              )}
            </div>
            <div>
              <label htmlFor={`${fid}-education`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.education')}
              </label>
              {isEditing ? (
                <textarea id={`${fid}-education`}
                  value={formData.education || ''}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder={t('specialistProfile.educationPlaceholder')}
                />
              ) : (
                <p className="text-gray-900 dark:text-gray-100">{formData.education || '-'}</p>
              )}
            </div>
            <div>
              <label htmlFor={`${fid}-certifications`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.certifications')}
              </label>
              {isEditing ? (
                <textarea id={`${fid}-certifications`}
                  value={formData.certifications || ''}
                  onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder={t('specialistProfile.certificationsPlaceholder')}
                />
              ) : (
                <p className="text-gray-900 dark:text-gray-100">{formData.certifications || '-'}</p>
              )}
            </div>
          </div>
        </div>

        {}
        <div>
          <h2 className="text-lg font-semibold mb-4">{t('specialistProfile.businessInfo')}</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${fid}-businessName`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.businessName')}
              </label>
              {isEditing ? (
                <input id={`${fid}-businessName`}
                  type="text"
                  value={formData.business_name || ''}
                  onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md"
                />
              ) : (
                <p className="text-gray-900 dark:text-gray-100">{formData.business_name || '-'}</p>
              )}
            </div>
            <div>
              <label htmlFor={`${fid}-businessType`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.businessType')}
              </label>
              {isEditing ? (
                <select id={`${fid}-businessType`}
                  value={formData.business_type || ''}
                  onChange={(e) => setFormData({ ...formData, business_type: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value="">-</option>
                  <option value="individual">{t('businessType.individual')}</option>
                  <option value="salon">{t('businessType.salon')}</option>
                  <option value="clinic">{t('businessType.clinic')}</option>
                  <option value="hospital">{t('businessType.hospital')}</option>
                  <option value="barbershop">{t('businessType.barbershop')}</option>
                  <option value="rehab_center">{t('businessType.rehabCenter')}</option>
                </select>
              ) : (
                <p className="text-gray-900 dark:text-gray-100">
                  {formData.business_type
                    ? labels.businessType(formData.business_type)
                    : '-'}
                </p>
              )}
            </div>
            <div className="col-span-2">
              <label htmlFor={`${fid}-address`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.address')}
              </label>
              {isEditing ? (
                <textarea id={`${fid}-address`}
                  value={formData.address || ''}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border rounded-md"
                />
              ) : (
                <p className="text-gray-900 dark:text-gray-100">{formData.address || '-'}</p>
              )}
            </div>
          </div>
        </div>

        {}
        <div>
          <h2 className="text-lg font-semibold mb-4">{t('specialistProfile.additionalInfo')}</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${fid}-description`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.description')}
              </label>
              {isEditing ? (
                <textarea id={`${fid}-description`}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder={t('specialistProfile.descriptionPlaceholder')}
                />
              ) : (
                <p className="text-gray-900 whitespace-pre-wrap dark:text-gray-100">{formData.description || '-'}</p>
              )}
            </div>
            <div>
              <label htmlFor={`${fid}-languages`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                {t('specialistProfile.languages')}
              </label>
              {isEditing ? (
                <input id={`${fid}-languages`}
                  type="text"
                  value={formData.languages || ''}
                  onChange={(e) => setFormData({ ...formData, languages: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder={t('specialistProfile.languagesPlaceholder')}
                />
              ) : (
                <p className="text-gray-900 dark:text-gray-100">{formData.languages || '-'}</p>
              )}
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="flex gap-4 pt-4 border-t">
            <Button
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? t('common.loading') : t('common.save')}
            </Button>
            <button
              onClick={handleCancel}
              disabled={loading}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              {t('common.cancel')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

