import type { HTMLAttributes, PropsWithChildren } from 'react'
import './Card.css'

type CardProps = PropsWithChildren<HTMLAttributes<HTMLElement>>

// 공용 카드 컴포넌트
export function Card({ children, className = '', ...props }: CardProps) {
  const cardClassName = ['ui-card', className].filter(Boolean).join(' ')

  return (
    <section className={cardClassName} {...props}>
      {children}
    </section>
  )
}
