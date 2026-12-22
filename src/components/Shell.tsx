import { Commissioner } from 'next/font/google'
import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getLab } from '@/data/site'
import { type Lang, UI } from '@/i18n'

// latin-ext carries ș, ț, ő and ű; without it they fall back to another font.
const sans = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

/** The whole document, the same for every language. Each root layout calls it with its own. */
export async function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const { theme } = await getLab(lang)
  const colours = Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--${k}`, v]))
  return (
    <html className={sans.variable} lang={lang} style={colours as React.CSSProperties}>
      <body>
        <a className="skip" href="#continut">
          {UI[lang].skip}
        </a>
        <Header lang={lang} />
        <main id="continut">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
