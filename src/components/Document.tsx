import type { Metadata } from 'next'
import { Alegreya_Sans } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { T, type Lang } from '@/lib/i18n'
import { SITE_URL } from '@/lib/meta'
import '@/app/site-menu.css'
import '@/app/globals.css'

// Slim and slightly hand-cut, like the lettering of the logo. latin-ext carries ő, ű, ă, ș and ț.
const sans = Alegreya_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700', '800'], variable: '--font-sans', display: 'swap' })

/** The whole page around the content; each language has its own root layout. */
export const Document = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <head>
      <link href="/favicon.ico" rel="icon" sizes="32x32" />
      <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
    </head>
    <body>
      <a href="#main" className="skip">{T[lang].skip}</a>
      <Header lang={lang} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real institution's name stays out of search results.
  robots: { index: false, follow: false },
}
