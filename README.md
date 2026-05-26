# React Starter Pack

React + Vite + TypeScript 기반으로 바로 기능 개발을 시작할 수 있게 만든 스타터팩입니다.

## 포함된 구성

- 라우팅: React Router
- 서버 상태: TanStack Query
- 전역 상태: Zustand
- API 클라이언트: Axios
- 에러 처리: react-error-boundary
- 단위 테스트: Vitest + React Testing Library + jest-dom
- E2E 테스트: Playwright
- 코드 품질: ESLint + Prettier + lint-staged + Husky
- 경로 별칭: `@/`
- 스타일 토큰: primitive / semantic 분리 + 다크 모드

## 시작 방법

```bash
npm install
npm run dev
```

환경변수는 `.env.example`를 참고해서 `.env` 파일을 만들면 됩니다.

```bash
VITE_API_BASE_URL=https://api.example.com
```

## 스크립트

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run typecheck
npm run test
npm run test:watch
npm run test:e2e
npm run test:e2e:ui
```

## 폴더 구조

```text
src
├─ app
│  ├─ layouts
│  ├─ providers
│  ├─ router
│  └─ styles
├─ pages
│  ├─ home
│  │  ├─ api
│  │  ├─ lib
│  │  ├─ model
│  │  └─ ui
│  └─ not-found
├─ shared
│  ├─ api
│  ├─ config
│  ├─ lib
│  ├─ store
│  └─ ui
└─ test
```

## 계층 사용 기준

`app`

- 앱 전체 조립 계층입니다.
- 라우터, 전역 프로바이더, 루트 레이아웃, 전역 스타일을 둡니다.

`pages`

- 주소 단위 화면을 둡니다.
- 페이지 안에서만 쓰는 API, 훅, 타입, 유틸, UI를 같이 관리합니다.

`shared`

- 여러 페이지에서 재사용할 공용 코드입니다.
- 공용 UI, 공용 API 클라이언트, 공용 store, 공용 설정을 둡니다.

`test`

- 전역 테스트 setup 파일을 둡니다.

## 페이지 구성 규칙

페이지는 필요에 따라 아래 계층으로 나눕니다.

- `ui`: 화면 컴포넌트
- `model`: 상태, 훅, 타입
- `lib`: 페이지 전용 상수나 유틸
- `api`: 페이지 전용 요청 함수

현재 예시는 아래를 참고하면 됩니다.

- [src/pages/home/ui/HomePage.tsx](/c:/Users/USER/Desktop/code-sheet-generator/src/pages/home/ui/HomePage.tsx)
- [src/pages/home/model/useHealthCheckQuery.ts](/c:/Users/USER/Desktop/code-sheet-generator/src/pages/home/model/useHealthCheckQuery.ts)
- [src/pages/home/api/fetchHealth.ts](/c:/Users/USER/Desktop/code-sheet-generator/src/pages/home/api/fetchHealth.ts)
- [src/pages/home/lib/health-check.ts](/c:/Users/USER/Desktop/code-sheet-generator/src/pages/home/lib/health-check.ts)

## 공용 UI 사용법

공용 UI는 `shared/ui` 아래에 둡니다.

- [src/shared/ui/button/Button.tsx](/c:/Users/USER/Desktop/code-sheet-generator/src/shared/ui/button/Button.tsx)
- [src/shared/ui/card/Card.tsx](/c:/Users/USER/Desktop/code-sheet-generator/src/shared/ui/card/Card.tsx)
- [src/shared/ui/index.ts](/c:/Users/USER/Desktop/code-sheet-generator/src/shared/ui/index.ts)

사용 예시:

```tsx
import { Button, Card } from '@/shared/ui'

export function SamplePage() {
  return (
    <Card className="sample-stack">
      <h2>샘플 카드</h2>
      <Button onClick={() => console.log('click')}>확인</Button>
    </Card>
  )
}
```

## 스타일 구조

전역 스타일은 `src/app/styles` 아래에서 역할별로 분리되어 있습니다.

- `tokens.css`: primitive / semantic 토큰
- `theme.css`: 라이트/다크 모드 테마 매핑
- `base.css`: reset, body, 기본 타이포
- `layout.css`: 루트 레이아웃 스타일
- `components.css`: 공용 클래스 스타일
- `index.css`: 위 파일들을 import하는 진입 파일

페이지 전용 스타일은 페이지 컴포넌트 옆에 둡니다.

- 예: [src/pages/home/ui/HomePage.css](/c:/Users/USER/Desktop/code-sheet-generator/src/pages/home/ui/HomePage.css)

## 테스트 구조

단위 테스트:

- 환경 설정: [src/test/setup.ts](/c:/Users/USER/Desktop/code-sheet-generator/src/test/setup.ts)
- 예시 테스트: [src/shared/ui/button/Button.test.tsx](/c:/Users/USER/Desktop/code-sheet-generator/src/shared/ui/button/Button.test.tsx)

E2E 테스트:

- 설정 파일: [playwright.config.ts](/c:/Users/USER/Desktop/code-sheet-generator/playwright.config.ts)
- 예시 시나리오: [tests/e2e/app.spec.ts](/c:/Users/USER/Desktop/code-sheet-generator/tests/e2e/app.spec.ts)

## VS Code 스니펫

자주 쓰는 스니펫은 [.vscode/react-starter.code-snippets](/c:/Users/USER/Desktop/code-sheet-generator/.vscode/react-starter.code-snippets)에 등록되어 있습니다.

주요 prefix:

- `pageui`: 페이지 UI 컴포넌트 템플릿
- `rqhook`: TanStack Query 훅 템플릿
- `rqapi`: API 함수 템플릿
- `zstore`: Zustand store 템플릿
- `routepage`: 라우트 등록 템플릿
- `uicard`: 공용 Card 사용 템플릿
- `uibutton`: 공용 Button 사용 템플릿
- `rtltest`: RTL 테스트 템플릿

## 권장 작업 순서

1. `pages` 아래에 새 페이지를 만들고 `ui / model / api / lib`를 필요한 만큼 나눕니다.
2. 여러 곳에서 쓸 가능성이 생기면 `shared`로 올립니다.
3. 서버 통신은 페이지별 `api` 함수와 `model`의 Query 훅으로 분리합니다.
4. 공용 UI는 `shared/ui`에 추가하고 테스트를 같이 붙입니다.
5. 스타일은 공용이면 `app/styles`, 페이지 전용이면 해당 페이지 옆에 둡니다.

## 참고

현재 폴더가 Git 저장소가 아니면 Husky 설치는 자동으로 건너뜁니다.
Git 저장소를 만든 뒤 아래 명령으로 pre-commit 훅을 활성화할 수 있습니다.

```bash
git init
npm run prepare
```
