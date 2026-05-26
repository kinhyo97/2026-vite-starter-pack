/// <reference types="vite/client" />

// import.meta의 타입 정의
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string
}

// import.meta.env의 타입 정의
interface ImportMeta {
  readonly env: ImportMetaEnv
}
