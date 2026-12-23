import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import { T } from '@/i18n'
import type { Lang } from '@/types'
import '@/app/globals.css'

/** The whole document. Each language has its own root layout, so <html lang> is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#content">
        {T[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="content">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
