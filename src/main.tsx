import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { AppProviders } from '@/app/providers/AppProviders'
import { router } from '@/app/router'
import '@/app/styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      {/* 라우터는 앱 전체 컨텍스트 안에서 동작하게 둔다. */}
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
)
