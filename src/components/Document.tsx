import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { STRINGS } from '@/strings'
import type { Lang } from '@/types'
import { hand, sans } from './fonts'
import '@/app/globals.css'

/** The whole document around a page. Each language has its own root layout, so <html lang> is right. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={`${sans.variable} ${hand.variable}`} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {STRINGS[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
