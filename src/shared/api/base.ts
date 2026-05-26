import axios from 'axios'
import { env } from '@/shared/config/env'

// apiClient 생성
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl || undefined,
  timeout: 10_000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // 공통 에러 로깅이나 토큰 만료 처리를 붙일 자리를 미리 열어둔다.
    return Promise.reject(error)
  },
)
