import { expect, test } from '@playwright/test'

test('홈 화면의 스타터팩 안내가 보인다', async ({ page }) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', {
      name: '바로 기능 개발을 시작할 수 있는 기본 세팅',
    }),
  ).toBeVisible()

  await expect(
    page.getByRole('button', { name: 'Zustand 상태 토글' }),
  ).toBeVisible()
})

test('없는 경로로 접근하면 404 페이지가 보인다', async ({ page }) => {
  await page.goto('/missing')

  await expect(page.getByText('404')).toBeVisible()
  await expect(
    page.getByRole('heading', { name: '페이지를 찾을 수 없습니다.' }),
  ).toBeVisible()
})
