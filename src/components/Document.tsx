import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { sans } from './fonts'
import '@/app/globals.css'

/** The whole HTML document, once per language and once more for the 404 page. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#content">
        {lang === 'ro' ? 'Sari la conținut' : 'Skip to content'}
      </a>
      <Header lang={lang} />
      <main id="content">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
