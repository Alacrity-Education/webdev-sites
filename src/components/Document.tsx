import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { type Lang, ui } from '@/i18n'
import { fonts } from './fonts'
import '@/app/globals.css'

/** The whole page around the content, in one language. Used by both root layouts and the 404 page. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={fonts} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {ui[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
