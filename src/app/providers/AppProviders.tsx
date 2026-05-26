import type { PropsWithChildren } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { ErrorBoundary } from 'react-error-boundary'
import { queryClient } from '@/shared/lib/react-query/queryClient'
import { ErrorFallback } from '@/shared/lib/error/ErrorFallback'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    // 전역 프로바이더를 한 곳에 모아두면 앱 진입점이 단순해진다.
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ErrorBoundary>
  )
}
