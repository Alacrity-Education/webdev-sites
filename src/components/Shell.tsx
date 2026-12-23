import React from 'react'
import '@/app/globals.css'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { type Lang, T } from '@/i18n'
import { sans } from './fonts'

/** The frame around every page, in one of the two languages. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {T[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
