'use client'

import { useRef, type ReactNode } from 'react'

// A link that leans toward the pointer when it gets close.
export default function Magnetic({
  children,
  className,
  href,
  external,
}: {
  children: ReactNode
  className?: string
  href: string
  external?: boolean
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  function onMove(e: React.PointerEvent) {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`
  }

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={() => ref.current && (ref.current.style.transform = '')}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
