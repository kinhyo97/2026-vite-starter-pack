import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '@/shared/ui/button/Button'

// 버튼 테스트
describe('Button', () => {
  it('버튼 텍스트를 화면에 렌더한다', () => {
    render(<Button>저장</Button>)

    expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument()
  })

  it('fullWidth 옵션이 있으면 전용 클래스를 붙인다', () => {
    render(<Button fullWidth>전체폭 버튼</Button>)

    expect(screen.getByRole('button', { name: '전체폭 버튼' })).toHaveClass(
      'ui-button--full',
    )
  })

  it('클릭 이벤트를 실행한다', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button onClick={onClick}>클릭</Button>)
    await user.click(screen.getByRole('button', { name: '클릭' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
