import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import '@fontsource-variable/sora'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kyle Yuen | Software Engineer',
  description:
    'Kyle Yuen is a San Francisco software engineer and full-stack developer building web apps, data tools and AI-powered products.',
  openGraph: {
    title: 'Kyle Yuen | Software Engineer',
    description: 'Full-stack apps, data tools and AI. Based in San Francisco.',
    images: ['/photos/hk9.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: '#07060d',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
