import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import type { Lang } from '@/types'
import '@/app/globals.css'

/** The whole page around the content. Each language has its own root layout, so <html lang> is right. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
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
