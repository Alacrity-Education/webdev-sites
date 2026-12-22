import { Archivo } from 'next/font/google'
import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { type Lang, UI } from '@/i18n'

// latin-ext carries ș, ț and ă; without it they fall back to another font.
const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

/** The whole document, the same for every language. Each root layout calls it with its own. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#content">
          {UI[lang].skip}
        </a>
        <Header lang={lang} />
        <main id="content">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
