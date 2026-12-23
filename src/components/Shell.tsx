import { Archivo } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { type Lang, T } from '@/i18n'
import '@/app/globals.css'

// The width axis gives the headings the broad letters of LABORATOR in the logo. latin-ext carries ș, ț and ă.
const sans = Archivo({ axes: ['wdth'], subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

/** The whole page around its content; one for each language, so <html lang> is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {T[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
