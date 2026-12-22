import { Albert_Sans } from 'next/font/google'
import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import './globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
const sans = Albert_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

/** The whole document, once per language, so `lang` is right on every page. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {lang === 'en' ? 'Skip to content' : 'Sari la conținut'}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
