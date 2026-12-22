import type { Metadata, Viewport } from 'next'
import { Fira_Sans } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { SITE_NAME, SITE_URL } from '@/utilities/site'

import './globals.css'

const font = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], variable: '--font', display: 'swap' })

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
