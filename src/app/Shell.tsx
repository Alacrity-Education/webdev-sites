import type { Metadata, Viewport } from 'next'
import { Commissioner } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { SITE_NAME, SITE_URL } from '@/utilities/site'

import './globals.css'

// FLAR and VOLM give the headings the flared strokes of the monogram.
const font = Commissioner({ subsets: ['latin', 'latin-ext'], axes: ['FLAR', 'VOLM'], variable: '--font', display: 'swap' })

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

export const shellViewport: Viewport = { themeColor: '#ffffff' }

export const shellMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype that carries a real organisation's name: never index it.
  robots: { index: false, follow: false },
  title: SITE_NAME,
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}
