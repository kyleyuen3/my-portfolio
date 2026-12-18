import type { Metadata } from 'next'
import s from '../site.module.css'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Reveal from '../components/Reveal'
import Gallery from './Gallery'
import { photos } from '../data'

export const metadata: Metadata = {
  title: 'Photos | Kyle Yuen',
  description: 'Travel and food photos from Hong Kong, Taiwan, Seattle, Vancouver, Hawaii and San Francisco.',
}

export default function PhotosPage() {
  return (
    <>
      <Nav />
      <main className={s.photosPage}>
        <div className={s.aurora} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <section className={s.section}>
          <Reveal as="p" className={s.eyebrow}>
            Photos
          </Reveal>
          <Reveal as="h1" className={s.heading} delay={80}>
            Places I&apos;ve been and <span className={s.gradText}>food I&apos;ve loved.</span>
          </Reveal>
          <Reveal as="p" className={s.body} delay={160}>
            Hong Kong, Taiwan, Seattle, Vancouver, Hawaii and home in San Francisco. Tap any photo to see it bigger.
          </Reveal>
          <Gallery photos={photos} />
        </section>
      </main>
      <Footer />
    </>
  )
}
