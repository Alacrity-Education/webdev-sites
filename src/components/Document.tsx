import type { Metadata } from 'next'
import { Source_Sans_3 } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { T, type Lang } from '@/lib/i18n'
import { SITE_URL } from '@/lib/meta'
import '@/app/site-menu.css'
import '@/app/globals.css'

// Humanist, like the lettering of the logo. latin-ext carries ă, ș, ț, ő and ű.
const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

/** The whole page around the content; each language has its own root layout. */
export const Document = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <head>
      <link href="/favicon.ico" rel="icon" sizes="32x32" />
      <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
    </head>
    <body>
      <a href="#continut" className="skip">{T[lang].skip}</a>
      <Header lang={lang} />
      <main id="continut" tabIndex={-1}>{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real institution's name stays out of search results.
  robots: { index: false, follow: false },
}
