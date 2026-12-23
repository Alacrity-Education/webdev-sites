import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { STRINGS } from '@/utilities/strings'
import { sans } from './fonts'

/** The document around every page, one per language. */
export const Frame: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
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
