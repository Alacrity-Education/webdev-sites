import { Alegreya_Sans, Yeseva_One } from 'next/font/google'
import React from 'react'
import type { Lang } from '../i18n'
import { Footer } from './Footer'
import { Header } from './Header'
import '../site.css'

const display = Yeseva_One({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--display', display: 'swap' })
const text = Alegreya_Sans({ weight: ['400', '700'], style: ['normal'], subsets: ['latin', 'latin-ext'], variable: '--text', display: 'swap' })

/** The whole document. Each language has its own root layout, so <html lang> is right. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${text.variable}`}>
      <head>
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link href="/favicon-32.png" rel="icon" sizes="32x32" type="image/png" />
      </head>
      <body>
        <a className="skip" href="#continut">
          {lang === 'ro' ? 'Sari la conținut' : 'Ugrás a tartalomra'}
        </a>
        <Header lang={lang} />
        <main id="continut">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
