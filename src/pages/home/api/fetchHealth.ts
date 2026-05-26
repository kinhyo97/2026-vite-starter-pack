import { apiClient } from '@/shared/api/base'
import { env } from '@/shared/config/env'
import { healthCheckFallbackMessage } from '@/pages/home/lib/health-check'
import type { HealthCheckResponse } from '@/pages/home/model/types'

export const fetchHealth = async (): Promise<HealthCheckResponse> => {
  // 실제 API가 없더라도 스타터팩 화면은 깨지지 않도록 안내 문구를 반환한다.
  if (!env.apiBaseUrl) {
    return {
      message: healthCheckFallbackMessage,
    }
  }

  const response = await apiClient.get<HealthCheckResponse>('/health')
  return response.data
}
