import { create } from 'zustand'

import { analyticsData, type Category, type Metric } from '../data/data'

type AnalyticsState = {
  categories: Category[]
  activeCategorySlug: string
  selectedMetricSlug: string | null
  setActiveCategory: (slug: string) => void
  setSelectedMetric: (slug: string | null) => void
  getCategoryBySlug: (slug: string) => Category | undefined
  getMetricBySlug: (categorySlug: string, metricSlug: string) => Metric | undefined
  getFeaturedMetrics: () => Metric[]
  getDashboardTotals: () => {
    totalMetrics: number
    growthMetrics: number
    attentionMetrics: number
  }
}

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  categories: analyticsData,
  activeCategorySlug: analyticsData[0]?.slug ?? '',
  selectedMetricSlug: analyticsData[0]?.metrics[0]?.slug ?? null,
  setActiveCategory: (slug) => set({ activeCategorySlug: slug }),
  setSelectedMetric: (slug) => set({ selectedMetricSlug: slug }),
  getCategoryBySlug: (slug) => get().categories.find((category) => category.slug === slug),
  getMetricBySlug: (categorySlug, metricSlug) =>
    get()
      .categories.find((category) => category.slug === categorySlug)
      ?.metrics.find((metric) => metric.slug === metricSlug),
  getFeaturedMetrics: () => get().categories.flatMap((category) => category.metrics).slice(0, 4),
  getDashboardTotals: () => {
    const metrics = get().categories.flatMap((category) => category.metrics)

    return {
      totalMetrics: metrics.length,
      growthMetrics: metrics.filter((metric) => metric.status === 'growth').length,
      attentionMetrics: metrics.filter((metric) => metric.status === 'attention').length,
    }
  },
}))
