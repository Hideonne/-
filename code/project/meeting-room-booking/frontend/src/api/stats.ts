import request from '@/utils/request'

export interface UsageItem {
  roomName: string
  count: number
}

export interface TrendItem {
  date: string
  count: number
}

export interface PopularItem {
  roomName: string
  count: number
}

export function getUsage(params?: { startDate?: string; endDate?: string }) {
  return request.get<UsageItem[]>('/stats/usage', params || {})
}

export function getTrend(params?: { days?: number }) {
  return request.get<TrendItem[]>('/stats/trend', params || { days: 7 })
}

export function getPopular(params?: { limit?: number }) {
  return request.get<PopularItem[]>('/stats/popular', params || { limit: 10 })
}
