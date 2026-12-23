import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Semi_Condensed } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { SITE_URL } from '@/utilities/site'

import './globals.css'

const text = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--font', display: 'swap' })
const heading = Barlow_Semi_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], variable: '--font-head', display: 'swap' })

/** The whole document; the three root layouts and the 404 page use it. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html lang={lang} className={`${text.variable} ${heading.variable}`} data-scroll-behavior="smooth">
    <body>
      <Header lang={lang} />
      <main id="content">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)

export const shellViewport: Viewport = { themeColor: '#ffffff' }

export const shellMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype that carries a real organisation's name: never index it.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}
