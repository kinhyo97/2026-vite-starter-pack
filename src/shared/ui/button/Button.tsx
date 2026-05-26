import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import './Button.css'

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    fullWidth?: boolean
  }
>

// 공용으로 사용할 버튼 컴포넌트
export function Button({
  children,
  className = '',
  fullWidth = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const buttonClassName = [
    'ui-button',
    fullWidth ? 'ui-button--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={buttonClassName} {...props}>
      {children}
    </button>
  )
}
