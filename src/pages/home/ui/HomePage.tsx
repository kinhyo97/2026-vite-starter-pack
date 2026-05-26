import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { healthCheckQueryKey } from '@/pages/home/lib/health-check'
import { useHealthCheckQuery } from '@/pages/home/model/useHealthCheckQuery'
import { useAppStore } from '@/shared/store/app-store'
import { Button, Card } from '@/shared/ui'
import './HomePage.css'

export function HomePage() {
  // 전역 store에서 준비 상태와 상태 변경 함수를 가져온다.
  const isReady = useAppStore((state) => state.isReady)
  const setReady = useAppStore((state) => state.setReady)

  // health-check 쿼리를 구독해서 데이터와 상태를 화면에 연결한다.
  const { data, isLoading, isError } = useHealthCheckQuery()

  useEffect(() => {
    // 첫 진입 시 한 번만 스타터팩 초기화 완료 상태를 표시한다.
    setReady(true)
  }, [setReady])

  return (
    <section className="home-page-grid">
      <Card className="home-page-stack">
        <h2>포함된 기본 세팅</h2>
        <ul className="home-page-list">
          <li>React Router 기반 라우팅</li>
          <li>TanStack Query 기본 QueryClient</li>
          <li>Zustand 전역 상태 샘플</li>
          <li>Axios API 클라이언트</li>
          <li>환경변수 예시 파일</li>
          <li>에러 바운더리와 404 페이지</li>
          <li>Prettier, lint-staged, Husky 설정</li>
          <li>`@/` import alias</li>
        </ul>
      </Card>

      <Card className="home-page-stack">
        <h2>앱 상태</h2>
        <p>전역 준비 상태: {isReady ? 'ready' : 'idle'}</p>
        <Button onClick={() => setReady(!isReady)}>Zustand 상태 토글</Button>
      </Card>

      <Card className="home-page-stack">
        <h2>서버 상태 샘플</h2>
        <p className="muted">
          `.env`에 <code>VITE_API_BASE_URL</code>을 넣으면{' '}
          <code>{healthCheckQueryKey[0]}</code> 쿼리가 `/health` 요청을
          보냅니다.
        </p>
        {/* 이미 분기가 되어있기 때문에 ?를 쓰지않고 &&문법으로 조건문 처리 */}
        {isLoading && <p>로딩 중...</p>}
        {isError && <p>API 요청에 실패했습니다. 엔드포인트를 확인해 주세요.</p>}
        {!isLoading && !isError && <p>{data?.message}</p>}
      </Card>

      <Card className="home-page-stack">
        <h2>바로 다음으로 할 일</h2>
        <h3>추천 스크립트</h3>
        <ul className="home-page-list">
          <li>
            개발 서버: <code>npm run dev</code>
          </li>
          <li>
            타입 체크: <code>npm run typecheck</code>
          </li>
          <li>
            린트 수정: <code>npm run lint:fix</code>
          </li>
          <li>
            포맷 적용: <code>npm run format</code>
          </li>
        </ul>
        <Link to="/missing">404 페이지 확인해보기</Link>
      </Card>
    </section>
  )
}
