import { existsSync } from 'node:fs'
import { execSync } from 'node:child_process'

// 깃 저장소가 아닐 때는 설치를 건너뛰어서 스타터팩 설치가 깨지지 않게 한다.
if (!existsSync('.git')) {
  console.log('husky install skipped: .git directory not found')
  process.exit(0)
}

execSync('npx husky .husky', { stdio: 'inherit' })
