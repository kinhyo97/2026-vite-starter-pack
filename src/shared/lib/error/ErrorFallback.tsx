import type { FallbackProps } from 'react-error-boundary'
import { Button, Card } from '@/shared/ui'

// 에러발생시 Error용 Fallback 화면 api실패처리는 하지 않음
export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const errorMessage =
    // 진짜 error객체인지 확인하기위해 instanceof Error 사용
    error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.'

  return (
    <Card className="error-box">
      <h2>예상하지 못한 오류가 발생했습니다.</h2>
      <p className="muted">
        에러 바운더리에서 잡은 오류입니다. 필요하면 여기에서 로깅 도구를
        연결하면 됩니다.
      </p>
      <pre>{errorMessage}</pre>
      <Button onClick={resetErrorBoundary}>다시 시도</Button>
    </Card>
  )
}
