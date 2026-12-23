import { Geologica } from 'next/font/google'
import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { UI } from '@/i18n'
import type { Lang } from '@/types'
import '@/app/globals.css'

// Round, even letters, close to the name in the firm's logo. latin-ext carries ș, ț and ă.
const sans = Geologica({
  subsets: ['latin', 'latin-ext'],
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
