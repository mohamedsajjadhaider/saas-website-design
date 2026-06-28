'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Visual entrance style */
  variant?: 'up' | 'scale'
  /** Delay in ms before the reveal animation runs */
  delay?: number
  /** Render as a different element if needed */
  as?: 'div' | 'section' | 'li' | 'span'
}

export function Reveal({
  children,
  className,
  variant = 'up',
  delay = 0,
  as: Tag = 'div',
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      // @ts-expect-error polymorphic ref
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={cn(
        variant === 'scale' ? 'reveal-scale' : 'reveal',
        visible && 'is-visible',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
