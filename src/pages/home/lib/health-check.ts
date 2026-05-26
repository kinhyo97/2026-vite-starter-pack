// health-check 쿼리 키와 기본 문구를 한 곳에 모아둔다.
export const healthCheckQueryKey = ['health-check'] as const

export const healthCheckFallbackMessage =
  'VITE_API_BASE_URL을 설정하면 API 연결을 바로 시작할 수 있습니다.'
