import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { T } from '@/i18n'
import type { Lang } from '@/types'
import { sans } from './fonts'
import { Grain } from './Plan'

/** The whole document around a page. One root layout per language uses it, so <html lang> is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#main">
        {T[lang].skip}
      </a>
      <Grain />
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
