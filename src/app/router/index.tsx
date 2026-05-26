import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/app/layouts/RootLayout'
import { HomePage } from '@/pages/home/ui/HomePage'
import { NotFoundPage } from '@/pages/not-found/ui/NotFoundPage'

// 리액트 라우터
export const router = createBrowserRouter([
  {
    path: '/',
    // 루트 레이아웃 안에서 자식 페이지를 교체해가며 렌더한다.
    element: <RootLayout />,
    // children으로 outlet 자리를 채울 페이지들을 연결한다.
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      // 비정상 url 요청시 notfoundpage를 보여줌
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
