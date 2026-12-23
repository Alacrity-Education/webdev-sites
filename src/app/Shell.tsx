import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { SITE_NAME, SITE_URL } from '@/utilities/site'

import './globals.css'

const font = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--font', axes: ['wdth'], display: 'swap' })

/** The whole document; the layout and the 404 page use it. */
export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <html lang="ro" className={font.variable} data-scroll-behavior="smooth">
    <body>
      <Header />
      <main id="continut">{children}</main>
      <Footer />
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
