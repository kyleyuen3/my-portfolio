import s from '../site.module.css'

export default function Footer() {
  return (
    <footer className={s.footer}>
      <span>© {new Date().getFullYear()} Kyle Yuen</span>
      <span>Built with Next.js · San Francisco</span>
    </footer>
  )
}
