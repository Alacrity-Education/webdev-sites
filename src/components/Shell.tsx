import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { sans } from './fonts'

/** The whole document around a page, in its language. */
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
