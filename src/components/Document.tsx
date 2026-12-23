import { Play, Source_Sans_3 } from 'next/font/google'
import type React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { T, type Lang } from '@/lib/i18n'
import '@/app/site-menu.css'
import '@/app/globals.css'

// Play is the typeface of the company's logo. latin-ext carries ő, ű, ă, ș and ț.
const head = Play({ subsets: ['latin', 'latin-ext'], weight: '700', variable: '--font-head', display: 'swap' })
const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

/** The whole page around the content; each language has its own root layout. */
export const Document = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html lang={lang} className={`${head.variable} ${sans.variable}`}>
    <head>
      <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
    </head>
    <body>
      <a href="#tartalom" className="skip">{T[lang].skip}</a>
      <Header lang={lang} />
      <main id="tartalom" tabIndex={-1}>{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
