import { Outlet } from 'react-router-dom'

// 루트의 레이아웃용 템플릿
export function RootLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">React Starter Pack</p>
          <h1>바로 기능 개발을 시작할 수 있는 기본 세팅</h1>
          <p className="subtitle">
            라우팅, 서버 상태, 전역 상태, API 클라이언트, 환경변수, 에러
            처리까지 먼저 깔아둔 상태입니다.
          </p>
        </div>
      </header>

      <main className="app-main">
        {/* 자식 라우트 화면은 Outlet 자리에 렌더된다. */}
        <Outlet />
      </main>
    </div>
  )
}
