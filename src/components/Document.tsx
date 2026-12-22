import { Barlow } from 'next/font/google'
import type React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { T, type Lang } from '@/lib/i18n'
import '@/app/site-menu.css'
import '@/app/globals.css'

// latin-ext carries ă, ș, ț, ő and ű.
const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font-sans', display: 'swap' })

/** The whole page around the content; each language has its own root layout. */
export const Document = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <head>
      <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      <link href="/favicon.ico" rel="alternate icon" sizes="32x32" />
    </head>
    <body>
      <a href="#continut" className="skip">{T[lang].skip}</a>
      <Header lang={lang} />
      <main id="continut" tabIndex={-1}>{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
