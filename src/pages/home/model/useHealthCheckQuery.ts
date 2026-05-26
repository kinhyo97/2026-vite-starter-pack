import { useQuery } from '@tanstack/react-query'
import { fetchHealth } from '@/pages/home/api/fetchHealth'
import { healthCheckQueryKey } from '@/pages/home/lib/health-check'

export const useHealthCheckQuery = () => {
  // health-check 쿼리를 실행하고 데이터와 상태를 구독한다.
  return useQuery({
    queryKey: healthCheckQueryKey,
    queryFn: fetchHealth,
  })
}
