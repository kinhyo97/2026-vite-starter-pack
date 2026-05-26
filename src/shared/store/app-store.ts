import { create } from 'zustand'

// Zustand store의 타입 정의
type AppStore = {
  // store 안에 inReady라는 불리언 상태
  isReady: boolean
  // boolean 값을 받아서 상태를 바꾸는 함수
  setReady: (nextReady: boolean) => void
}

// zustandStore 생성
export const useAppStore = create<AppStore>((set) => ({
  isReady: false,
  setReady: (nextReady) => {
    // 앱 초기화 완료 여부를 전역으로 공유할 때 바로 쓸 수 있다.
    set({ isReady: nextReady })
  },
}))
