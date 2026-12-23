import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { sans } from './fonts'
import '@/app/globals.css'

/** The document around every page. Each language has its own root layout, so <html lang> is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href={lang === 'ro' ? '#continut' : '#content'}>
        {lang === 'ro' ? 'Sari la conținut' : 'Skip to content'}
      </a>
      <Header lang={lang} />
      <main id={lang === 'ro' ? 'continut' : 'content'}>{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
