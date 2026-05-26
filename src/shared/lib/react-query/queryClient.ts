import { QueryClient } from '@tanstack/react-query'

// tanstack queryclient를 생성한다
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 데이터를 30초 동안 fresh 상태로 간주한다.
      staleTime: 1000 * 30,
      // 1번까지 재시도
      retry: 1,
      // 브라우저 창에 다시 돌아왔을 때 자동 재요청을 하지 않음
      refetchOnWindowFocus: false,
    },
  },
})
