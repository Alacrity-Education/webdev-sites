import React from 'react'
import '@/app/globals.css'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { STRINGS } from '@/strings'
import type { Lang } from '@/types'
import { sans } from './fonts'

/** The whole document for one language: used by both root layouts and by the 404 page. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#content">
        {STRINGS[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="content">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
