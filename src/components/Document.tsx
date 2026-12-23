import { Barlow } from 'next/font/google'
import type React from 'react'

import { texts } from '@/content'
import type { Lang } from '@/lib/routes'
import { Footer } from './Footer'
import { Header } from './Header'
import '@/app/site-menu.css'
import '@/app/globals.css'

// latin-ext carries ă, ș, ț, ő and ű.
const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '800'], variable: '--font-sans', display: 'swap' })

/** The whole page around the content; each language has its own root layout. */
export const Document = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <head>
      <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      <link href="/favicon.ico" rel="alternate icon" sizes="48x48" />
    </head>
    <body>
      <a href="#continut" className="skip">{texts[lang].ui.skip}</a>
      <Header lang={lang} />
      <main id="continut" tabIndex={-1}>{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
