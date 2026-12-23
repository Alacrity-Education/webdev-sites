import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Locale } from '@/types'
import { sans } from './fonts'
import '@/app/globals.css'

/** The document around every page, one per language, so <html lang> is right. */
export const Shell: React.FC<{ locale: Locale; children: React.ReactNode }> = ({ locale, children }) => (
  <html className={sans.variable} lang={locale}>
    <body>
      <a className="skip" href="#continut">
        {locale === 'ro' ? 'Sari la conținut' : 'Ugrás a tartalomhoz'}
      </a>
      <Header locale={locale} />
      <main id="continut">{children}</main>
      <Footer locale={locale} />
    </body>
  </html>
)
