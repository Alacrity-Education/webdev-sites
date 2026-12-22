import React from 'react'
import '@/app/globals.css'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { t } from '@/i18n'
import type { Lang } from '@/types'
import { sans } from './fonts'

/** The whole document around a page. One per language, so that <html lang> is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {t(lang).skip}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
