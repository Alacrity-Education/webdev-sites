import { IBM_Plex_Sans } from 'next/font/google'
import React from 'react'

import { getContact } from '@/data/site'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { type Lang, T } from '@/i18n'
import '@/app/globals.css'
import { OfferBar } from './OfferBar'

// latin-ext carries ș, ț and ă. The figures all have one width, so article numbers line up.
const sans = IBM_Plex_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })

/** The whole page around its content; one for each language, so <html lang> is right. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = async ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {T[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <OfferBar email={(await getContact()).email} lang={lang} />
      <Footer lang={lang} />
    </body>
  </html>
)
