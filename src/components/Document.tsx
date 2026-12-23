import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { fonts } from './fonts'
import { QuoteBar } from './Quote'
import '@/app/globals.css'

/** The whole page around the content, in one language. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={fonts} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {lang === 'ro' ? 'Sari la conținut' : 'Skip to content'}
      </a>
      <Header lang={lang} />
      <main id="continut">
        {children}
        <QuoteBar lang={lang} />
      </main>
      <Footer lang={lang} />
    </body>
  </html>
)
