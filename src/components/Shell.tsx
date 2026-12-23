import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import type { Lang } from '@/types'
import '@/app/globals.css'

/** The document around every page. Romanian and English each have their own root layout, so `lang` is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} data-scroll-behavior="smooth" lang={lang}>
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
