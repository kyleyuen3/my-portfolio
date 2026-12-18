'use client'

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from 'react'

// Fades and lifts its children into view the first time they scroll on screen.
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
  style,
  id,
}: {
  id?: string
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = 'true'
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} id={id} data-reveal className={className} style={{ ...style, '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}
