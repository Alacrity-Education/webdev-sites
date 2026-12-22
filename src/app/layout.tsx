import type { Metadata, Viewport } from 'next'
import { Andika } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'

import './globals.css'

// Andika is drawn for people who are learning to read. latin-ext carries ă, ș and ț.
const font = Andika({ weight: ['400', '700'], subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={font.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const viewport: Viewport = { themeColor: '#3b539b' }

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // A prototype that carries a real kindergarten's name: never index it.
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: SITE_TAGLINE,
  icons: { icon: [{ url: '/favicon.png', sizes: '64x64' }] },
  twitter: { card: 'summary_large_image' },
}
