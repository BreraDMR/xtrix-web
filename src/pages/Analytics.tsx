import { useState, useId } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from '../hooks/useTranslation'
import { useAuthStore } from '../store/authStore'
import { useMyPermissions } from '../hooks/useMyPermissions'
import api from '../api/client'
import type { Schema } from '../api/types'

// the contract says "list of dicts" for cohort_table; the rows are CohortData on the API side
type CohortRow = { cohort_month: string; total_clients: number } & Partial<Record<`month_${number}`, number | null>>
import LoadingSpinner from '../components/LoadingSpinner'
import NoAccess from '../components/NoAccess'
import { apiErrorStatus } from '../api/errors'
import AttendanceStats from '../components/AttendanceStats'
import SourcesPlanPanel from '../components/analytics/SourcesPlanPanel'
import StaffLoadPanel from '../components/analytics/StaffLoadPanel'
import SalonsSummaryPanel from '../components/analytics/SalonsSummaryPanel'
import BookingFunnelPanel from '../components/analytics/BookingFunnelPanel'
import Tabs from '../ui/Tabs'
import StatusBadge from '../ui/StatusBadge'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import { formatCurrency } from '../utils/currency'
import { dayEnd, dayStart, today } from '../utils/dates'

type TabType = 'retention' | 'cohorts' | 'trends' | 'forecast' | 'services' | 'insights' | 'benchmarks' | 'sources' | 'staffLoad' | 'salons'

export default function Analytics() {
  const fid = useId()
  const { t } = useTranslation()
  const currency = useBusinessCurrency()
  const [tabChoice, setActiveTab] = useState<TabType>('retention')
  // W54: staff read the salon's reports by their role; money needs the money section and amounts not hidden
  const { user } = useAuthStore()
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user.employer_id)
  const permissions = useMyPermissions(user?.id, isStaff).data
  const seesMoney = !isStaff || (!!permissions && !permissions.hide_amounts && (permissions.sections.money ?? 'none') !== 'none')
  // R25: only an owner of two or more salons gets the summary across them
  const isOwner = user?.role === 'business_owner'
  const ownsSeveral = (useQuery({
    queryKey: ['businesses-mine'],
    queryFn: async () => (await api.get<{ id: number }[]>('/businesses/mine')).data,
    enabled: isOwner,
  }).data?.length ?? 0) > 1
  const [dateFrom, setDateFrom] = useState<string>(() => {
    const now = new Date()
    return today(new Date(now.getFullYear(), now.getMonth() - 3, 1))
  })
  const [dateTo, setDateTo] = useState<string>(() => {
    const now = new Date()
    return today(new Date(now.getFullYear(), now.getMonth() + 1, 0))
  })
  
  const [trendChoice, setTrendMetric] = useState<'revenue' | 'clients' | 'visits' | 'average_check' | 'load'>('revenue')
  const trendMetric = seesMoney || (trendChoice !== 'revenue' && trendChoice !== 'average_check') ? trendChoice : 'visits'
  const [trendComparison, setTrendComparison] = useState<'MoM' | 'WoW' | 'YoY'>('MoM')
  const [forecastChoice, setForecastType] = useState<'revenue' | 'visits'>('revenue')
  const forecastType = seesMoney ? forecastChoice : 'visits'
  const [forecastPeriods, setForecastPeriods] = useState(3)

  const tabs: { id: TabType; label: string }[] = [
    { id: 'retention', label: t('analytics.retention') },
    { id: 'cohorts', label: t('analytics.cohorts') },
    { id: 'trends', label: t('analytics.trends') },
    { id: 'forecast', label: t('analytics.forecast') },
    ...(seesMoney ? [
      { id: 'services' as const, label: t('analytics.services_specialists') },
      { id: 'insights' as const, label: t('analytics.insights') },
      { id: 'benchmarks' as const, label: t('analytics.benchmarks') },
      { id: 'sources' as const, label: t('sources.tab') },
    ] : []),
    { id: 'staffLoad', label: t('staffLoad.tab') },
    ...(ownsSeveral ? [{ id: 'salons' as const, label: t('salonsSummary.tab') }] : []),
  ]
  const activeTab: TabType = tabs.some(({ id }) => id === tabChoice) ? tabChoice : 'retention'

  const { data: retentionData, isLoading: isLoadingRetention, error: retentionError } = useQuery({
    queryKey: ['retention-metrics', dateFrom, dateTo],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (dateFrom) params.append('date_from', dayStart(dateFrom))
      if (dateTo) params.append('date_to', dayEnd(dateTo))
      const { data } = await api.get<Schema<'RetentionMetricsResponse'>>(`/analytics/retention/metrics?${params.toString()}`)
      return data
    },
    enabled: activeTab === 'retention',
    retry: (count, error) => apiErrorStatus(error) !== 403 && count < 3,
  })

  const { data: cohortsData, isLoading: isLoadingCohorts } = useQuery({
    queryKey: ['cohorts', dateFrom, dateTo],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (dateFrom) params.append('date_from', dayStart(dateFrom))
      if (dateTo) params.append('date_to', dayEnd(dateTo))
      const { data } = await api.get<Schema<'CohortTableResponse'>>(`/analytics/retention/cohorts?${params.toString()}`)
      return data
    },
    enabled: activeTab === 'cohorts',
  })

  const { data: trendsData, isLoading: isLoadingTrends } = useQuery({
    queryKey: ['trends', trendMetric, trendComparison],
    queryFn: async () => {
      const { data } = await api.get<Schema<'TrendsAnalysisResponse'>>('/analytics/trends', {
        params: {
          metric: trendMetric,
          comparison_type: trendComparison,
        },
      })
      return data
    },
    enabled: activeTab === 'trends',
  })

  const { data: forecastData, isLoading: isLoadingForecast } = useQuery({
    queryKey: ['forecast', forecastType, forecastPeriods],
    queryFn: async () => {
      const { data } = await api.get<Schema<'ForecastResponse'>>('/analytics/forecast', {
        params: {
          forecast_type: forecastType,
          periods: forecastPeriods,
        },
      })
      return data
    },
    enabled: activeTab === 'forecast',
  })

  const { data: servicesData, isLoading: isLoadingServices } = useQuery({
    queryKey: ['services-specialists', dateFrom, dateTo],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (dateFrom) params.append('date_from', dayStart(dateFrom))
      if (dateTo) params.append('date_to', dayEnd(dateTo))
      const { data } = await api.get<Schema<'ServiceAndSpecialistAnalyticsResponse'>>(`/analytics/services-specialists?${params.toString()}`)
      return data
    },
    enabled: activeTab === 'services',
  })

  const { data: insightsData, isLoading: isLoadingInsights } = useQuery({
    queryKey: ['insights'],
    queryFn: async () => {
      const { data } = await api.get<Schema<'SmartInsightsResponse'>>('/analytics/insights')
      return data
    },
    enabled: activeTab === 'insights',
  })

  const { data: benchmarksData, isLoading: isLoadingBenchmarks } = useQuery({
    queryKey: ['benchmarks'],
    queryFn: async () => {
      const { data } = await api.get<Schema<'AnonymousBenchmarksResponse'>>('/analytics/benchmarks')
      return data
    },
    enabled: activeTab === 'benchmarks',
  })

  // XT-1160: a role without the reports gets a 403 here - say so instead of "no data"
  if (apiErrorStatus(retentionError) === 403) return (
    <div>
      <h1 className="page-title">{t('analytics.title')}</h1>
      <div className="mt-6"><NoAccess /></div>
    </div>
  )

  return (
    <div>
      <div className="page-toolbar">
        <div>
          <h1 className="page-title">{t('analytics.title')}</h1>
          <p className="page-subtitle">{t('analytics.subtitle')}</p>
        </div>
      </div>

      <Tabs tabs={tabs} value={activeTab} onChange={setActiveTab} label={t('analytics.title')} />

      {}
      {(activeTab === 'retention' || activeTab === 'cohorts' || activeTab === 'services' || activeTab === 'sources' || activeTab === 'staffLoad' || activeTab === 'salons') && (
        <div className="ui-card p-4 rounded-lg mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <label htmlFor={`${fid}-date_from`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('analytics.date_from')}</label>
              <input id={`${fid}-date_from`}
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
              />
            </div>
            <div>
              <label htmlFor={`${fid}-date_to`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('analytics.date_to')}</label>
              <input id={`${fid}-date_to`}
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
              />
            </div>
          </div>
        </div>
      )}

      {}
      {activeTab === 'retention' && (
        <div className="space-y-6">
          {isLoadingRetention ? (
            <LoadingSpinner />
          ) : retentionData ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="ui-card p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.retention_7_days')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{retentionData.retention_7_days?.toFixed(1) || 0}%</p>
                </div>
                <div className="ui-card p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.retention_30_days')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{retentionData.retention_30_days?.toFixed(1) || 0}%</p>
                </div>
                <div className="ui-card p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.retention_90_days')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{retentionData.retention_90_days?.toFixed(1) || 0}%</p>
                </div>
                <div className="ui-card p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.repeat_rate')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{retentionData.repeat_rate?.toFixed(1) || 0}%</p>
                </div>
                <div className="ui-card p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.total_clients')}</h3>
                  <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{retentionData.total_clients || 0}</p>
                </div>
                <div className="ui-card p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.repeat_clients')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{retentionData.repeat_clients || 0}</p>
                </div>
              </div>
              {retentionData.average_days_between_visits && (
                <div className="ui-card p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.avg_days_between_visits')}</h3>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{retentionData.average_days_between_visits.toFixed(1)} days</p>
                </div>
              )}
            </>
          ) : (
            <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{t('analytics.no_data')}</div>
          )}
        </div>
      )}

      {}
      {activeTab === 'cohorts' && (
        <div className="space-y-6">
          {isLoadingCohorts ? (
            <LoadingSpinner />
          ) : cohortsData?.cohort_table && cohortsData.cohort_table.length > 0 ? (
            <div className="ui-card rounded-lg overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.cohort_month')}</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.total_clients')}</th>
                    {[0, 1, 2, 3, 4, 5, 6].map((month) => (
                      <th key={month} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">
                        M{month}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                  {(cohortsData.cohort_table as CohortRow[]).map((cohort, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">{cohort.cohort_month}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{cohort.total_clients}</td>
                      {[0, 1, 2, 3, 4, 5, 6].map((month) => (
                        <td key={month} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {cohort[`month_${month}`]?.toFixed(1) || '-'}%
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{t('analytics.no_data')}</div>
          )}
        </div>
      )}

      {}
      {activeTab === 'trends' && (
        <div className="space-y-6">
          <div className="ui-card p-4 rounded-lg">
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-1">
                <label htmlFor={`${fid}-trend_metric`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('analytics.trend_metric')}</label>
                <select id={`${fid}-trend_metric`}
                  value={trendMetric}
                  onChange={(e) => setTrendMetric(e.target.value as typeof trendMetric)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                >
                  {seesMoney && <option value="revenue">{t('analytics.metric_revenue')}</option>}
                  <option value="clients">{t('analytics.metric_clients')}</option>
                  <option value="visits">{t('analytics.metric_visits')}</option>
                  {seesMoney && <option value="average_check">{t('analytics.metric_average_check')}</option>}
                  <option value="load">{t('analytics.metric_load')}</option>
                </select>
              </div>
              <div className="flex-1">
                <label htmlFor={`${fid}-trend_comparison`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('analytics.trend_comparison')}</label>
                <select id={`${fid}-trend_comparison`}
                  value={trendComparison}
                  onChange={(e) => setTrendComparison(e.target.value as typeof trendComparison)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                >
                  <option value="MoM">{t('analytics.comparison_mom')}</option>
                  <option value="WoW">{t('analytics.comparison_wow')}</option>
                  <option value="YoY">{t('analytics.comparison_yoy')}</option>
                </select>
              </div>
            </div>
          </div>

          {isLoadingTrends ? (
            <LoadingSpinner />
          ) : trendsData ? (
            <div className="ui-card p-6 rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.current_value')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{trendsData.current_value?.toFixed(2)}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.previous_value')}</h3>
                  <p className="text-3xl font-bold text-gray-600 dark:text-gray-400">{trendsData.previous_value?.toFixed(2)}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.change')}</h3>
                  <p className={`text-3xl font-bold ${(trendsData.change ?? 0) >= 0 ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-red-ink)]'}`}>
                    {trendsData.change == null ? '—' : `${trendsData.change >= 0 ? '+' : ''}${trendsData.change.toFixed(2)}`}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.change_percent')}</h3>
                  <p className={`text-3xl font-bold ${(trendsData.change_percent ?? 0) >= 0 ? 'text-[var(--tint-green-ink)]' : 'text-[var(--tint-red-ink)]'}`}>
                    {trendsData.change_percent == null ? '—' : `${trendsData.change_percent >= 0 ? '+' : ''}${trendsData.change_percent.toFixed(2)}%`}
                    <span className="ml-2 text-2xl">
                      {trendsData.trend_direction === 'up' ? '📈' : trendsData.trend_direction === 'down' ? '📉' : '➡️'}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{t('analytics.no_data')}</div>
          )}
        </div>
      )}

      {}
      {activeTab === 'forecast' && (
        <div className="space-y-6">
          <div className="ui-card p-4 rounded-lg">
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-1">
                <label htmlFor={`${fid}-forecast_type`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('analytics.forecast_type')}</label>
                <select id={`${fid}-forecast_type`}
                  value={forecastType}
                  onChange={(e) => setForecastType(e.target.value as typeof forecastType)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                >
                  {seesMoney && <option value="revenue">{t('analytics.forecast_revenue')}</option>}
                  <option value="visits">{t('analytics.forecast_visits')}</option>
                </select>
              </div>
              <div className="flex-1">
                <label htmlFor={`${fid}-forecast_periods`} className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{t('analytics.forecast_periods')}</label>
                <input id={`${fid}-forecast_periods`}
                  type="number"
                  min="1"
                  max="12"
                  value={forecastPeriods}
                  onChange={(e) => setForecastPeriods(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:border-gray-600"
                />
              </div>
            </div>
          </div>

          {isLoadingForecast ? (
            <LoadingSpinner />
          ) : forecastData ? (
            <div className="space-y-4">
              <div className="ui-card p-6 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.historical_average')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{forecastData.historical_average?.toFixed(2)}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 dark:text-gray-300">{t('analytics.last_value')}</h3>
                  <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{forecastData.last_value?.toFixed(2)}</p>
                </div>
              </div>
              <div className="ui-card rounded-lg overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.forecastPeriod')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.forecastValue')}</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                    {forecastData.forecast?.map((f, idx) => (
                      <tr key={idx}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">{f.period}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{f.forecasted_value?.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{t('analytics.no_data')}</div>
          )}
        </div>
      )}

      {}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <AttendanceStats dateFrom={dateFrom} dateTo={dateTo} />
          {isLoadingServices ? (
            <LoadingSpinner />
          ) : servicesData ? (
            <>
              {}
              <div className="ui-card rounded-lg overflow-x-auto">
                <h3 className="text-xl font-semibold text-gray-900 p-4 border-b border-gray-200 dark:text-gray-100 dark:border-gray-700">{t('analytics.byService')}</h3>
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.service_name')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.visit_count')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.total_revenue')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.avg_price')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.unique_clients')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.ltv_per_client')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.visits_per_client')}</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                    {servicesData.services?.map((service, idx) => (
                      <tr key={idx}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">{service.service_name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{service.visit_count}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatCurrency(service.total_revenue, currency)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatCurrency(service.average_price, currency)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{service.unique_clients}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatCurrency(service.ltv_per_client, currency)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{service.visits_per_client?.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {}
              <div className="ui-card rounded-lg overflow-x-auto">
                <h3 className="text-xl font-semibold text-gray-900 p-4 border-b border-gray-200 dark:text-gray-100 dark:border-gray-700">{t('analytics.bySpecialist')}</h3>
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.specialist_name')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.visit_count')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.total_revenue')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.avg_check')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.unique_clients')}</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('analytics.revenue_per_client')}</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                    {servicesData.specialists?.map((specialist, idx) => (
                      <tr key={idx}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">{specialist.specialist_name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{specialist.visit_count}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatCurrency(specialist.total_revenue, currency)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatCurrency(specialist.average_check, currency)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{specialist.unique_clients}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatCurrency(specialist.revenue_per_client, currency)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{t('analytics.no_data')}</div>
          )}
        </div>
      )}

      {}
      {activeTab === 'insights' && (
        <div className="space-y-4">
          {isLoadingInsights ? (
            <LoadingSpinner />
          ) : insightsData?.insights && insightsData.insights.length > 0 ? (
            insightsData.insights.map((insight, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-xl shadow-md border-l-4 ${
                  insight.type === 'warning'
                    ? 'bg-[var(--tint-amber)] border-[color-mix(in_srgb,var(--tint-amber-ink)_60%,transparent)]'
                    : insight.type === 'success'
                    ? 'bg-[var(--tint-green)] border-[color-mix(in_srgb,var(--tint-green-ink)_60%,transparent)]'
                    : 'bg-[var(--workspace-accent-soft)] border-blue-400'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{insight.title}</h3>
                      <StatusBadge tone={insight.priority === 'high' ? 'danger' : insight.priority === 'medium' ? 'warning' : 'neutral'} className="px-2 py-1">
                        {insight.priority === 'high'
                          ? t('analytics.insight_priority_high')
                          : insight.priority === 'medium'
                          ? t('analytics.insight_priority_medium')
                          : t('analytics.insight_priority_low')}
                      </StatusBadge>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{insight.message}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{t('analytics.no_data')}</div>
          )}
        </div>
      )}

      {}
      {activeTab === 'staffLoad' && <StaffLoadPanel dateFrom={dateFrom} dateTo={dateTo} />}
      {activeTab === 'salons' && <SalonsSummaryPanel dateFrom={dateFrom} dateTo={dateTo} />}

      {activeTab === 'sources' && (
        // the plan is for the month the period ends in
        <div className="space-y-6">
          <SourcesPlanPanel month={dateTo.slice(0, 7)} dateFrom={dateFrom} dateTo={dateTo} />
          <BookingFunnelPanel dateFrom={dateFrom} dateTo={dateTo} />
        </div>
      )}

      {activeTab === 'benchmarks' && (
        <div className="space-y-6">
          {isLoadingBenchmarks ? (
            <LoadingSpinner />
          ) : benchmarksData ? (
            benchmarksData.available ? (
              <div className="ui-card p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 dark:text-gray-100">{t('analytics.benchmarks_available')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('analytics.business_count')}</h4>
                    <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{benchmarksData.business_count}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('analytics.avg_check_benchmark')}</h4>
                    <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{formatCurrency(benchmarksData.average_check, currency)}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('analytics.avg_visits_per_client')}</h4>
                    <p className="font-bold text-[22px] text-[var(--workspace-ink)]">{benchmarksData.average_visits_per_client?.toFixed(2)}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('analytics.avg_retention_rate')}</h4>
                    <p className="text-2xl font-bold text-[var(--tint-amber-ink)]">{benchmarksData.average_retention_rate?.toFixed(2)}%</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">{t('analytics.avg_daily_load')}</h4>
                    <p className="text-2xl font-bold text-[var(--workspace-accent)]">{benchmarksData.average_daily_load?.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{benchmarksData.reason || t('analytics.benchmarks_not_available')}</div>
            )
          ) : (
            <div className="ui-card p-8 rounded-lg text-center text-gray-500 dark:text-gray-400">{t('analytics.no_data')}</div>
          )}
        </div>
      )}
    </div>
  )
}
