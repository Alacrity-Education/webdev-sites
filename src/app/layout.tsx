import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'

import './globals.css'

// A plain grotesque, close to the lettering on the building; latin-ext carries ă, ș and ț.
const font = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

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

export const viewport: Viewport = { themeColor: '#c4161c' }

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // A prototype that carries a real institution's name: never index it.
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: SITE_TAGLINE,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
  },
  twitter: { card: 'summary_large_image' },
}
