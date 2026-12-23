import { IBM_Plex_Sans } from 'next/font/google'
import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { UI } from '@/i18n'
import type { Lang } from '@/types'
import '@/app/globals.css'

// A plain engineering typeface. latin-ext carries ș, ț and ă.
const sans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--f-sans',
  display: 'swap',
})

/** The whole page around the content, once for each language. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({
  lang,
  children,
}) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#continut">
        {UI[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
