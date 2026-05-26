import { Link } from 'react-router-dom'
import { Card } from '@/shared/ui'

// 비정상 라우팅 요청시 보여줄 NotFoundPage
export function NotFoundPage() {
  return (
    <Card className="not-found">
      <p className="eyebrow">404</p>
      <h2>페이지를 찾을 수 없습니다.</h2>
      <p className="muted">
        라우팅 기본 세팅이 잘 붙어 있는지 확인할 때 같이 쓰기 좋은 샘플입니다.
      </p>
      <Link to="/">홈으로 돌아가기</Link>
    </Card>
  )
}
