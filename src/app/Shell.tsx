import type { Metadata, Viewport } from 'next'
import { Overpass } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/components/site/content'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'

import './globals.css'

// Overpass follows the letters of road signs. latin-ext carries ă, ș and ț.
const font = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

/** The whole document; both root layouts and the 404 page use it. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html lang={lang} className={font.variable} data-scroll-behavior="smooth">
    <body>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)

export const shellViewport: Viewport = { themeColor: '#0068b4' }

export const shellMetadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // A prototype that carries a real association's name: never index it.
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
