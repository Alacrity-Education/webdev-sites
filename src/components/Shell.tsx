import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { setLang, t } from '@/i18n/lang'
import type { Lang } from '@/types'
import { sans } from './fonts'

/** The document around every page: header, content, footer, in one language. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  setLang(lang)
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#continut">
          {t().skip}
        </a>
        <Header lang={lang} />
        <main id="continut">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
