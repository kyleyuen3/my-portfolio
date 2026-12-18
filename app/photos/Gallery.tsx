'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import s from '../site.module.css'

type Photo = { src: string; alt: string; width: number; height: number }

// Masonry grid; clicking a photo opens it full screen with arrow-key navigation.
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close, step])

  return (
    <>
      <div className={s.masonry}>
        {photos.map((p, i) => (
          <button key={p.src} className={s.masonryItem} onClick={() => setOpen(i)} style={{ '--d': `${(i % 6) * 70}ms` } as React.CSSProperties}>
            <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 300px" />
          </button>
        ))}
      </div>

      {open !== null &&
        createPortal(
        <div className={s.lightbox} role="dialog" aria-modal="true" aria-label={photos[open].alt} onClick={close}>
          <button className={s.lbClose} onClick={close} aria-label="Close">
            ✕
          </button>
          <button className={`${s.lbNav} ${s.lbPrev}`} onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous photo">
            ‹
          </button>
          <figure className={s.lbFigure} onClick={(e) => e.stopPropagation()}>
            <Image key={photos[open].src} src={photos[open].src} alt={photos[open].alt} fill sizes="90vw" />
            <figcaption>{photos[open].alt}</figcaption>
          </figure>
          <button className={`${s.lbNav} ${s.lbNext}`} onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next photo">
            ›
          </button>
        </div>,
          document.body
        )}
    </>
  )
}
