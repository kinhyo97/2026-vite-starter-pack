// env파일 위치를 찾는다
const getEnv = (key: keyof ImportMetaEnv) => {
  return import.meta.env[key]
}

// env파일로부터 api_base_url을 설정
export const env = {
  apiBaseUrl: getEnv('VITE_API_BASE_URL') || '',
}
