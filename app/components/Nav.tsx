'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import s from '../site.module.css'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/photos', label: 'Photos' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0))
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className={s.progress} aria-hidden="true" />
      <header className={`${s.nav} ${scrolled ? s.navScrolled : ''}`}>
        <Link href="/" className={s.logo} aria-label="Kyle Yuen, home">
          <span className={s.logoMark}>KY</span>
          <span className={s.logoText}>Kyle Yuen</span>
        </Link>
        <nav className={`${s.navLinks} ${open ? s.navOpen : ''}`} aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" className={s.navCta} onClick={() => setOpen(false)}>
            Let&apos;s talk
          </Link>
        </nav>
        <button
          className={s.menuBtn}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>
    </>
  )
}
