import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { sans } from './fonts'
import '@/app/globals.css'

const SKIP = { ro: 'Sari la conținut', en: 'Skip to content', fr: 'Aller au contenu' }

/** The whole document, one root layout per language, so <html lang> is right everywhere. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {SKIP[lang]}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
