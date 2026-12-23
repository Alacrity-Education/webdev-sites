import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans, stencil } from '@/components/fonts'
import { type Lang, UI } from '@/i18n'
import './globals.css'

/** The whole document around a page. Each language has its own root layout, so `lang` is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={`${sans.variable} ${stencil.variable}`} lang={lang}>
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
