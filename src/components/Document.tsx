import { Red_Hat_Display, Red_Hat_Text } from 'next/font/google'
import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { UI } from '@/i18n'
import type { Lang } from '@/types'
import '@/app/globals.css'

// Round, wide capitals like the letters of the logo. latin-ext carries ș, ț and ă.
const text = Red_Hat_Text({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  variable: '--f-text',
  display: 'swap',
})
const display = Red_Hat_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['700'],
  variable: '--f-display',
  display: 'swap',
})

/** The whole page around the content, once for each language. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({
  lang,
  children,
}) => (
  <html className={`${text.variable} ${display.variable}`} lang={lang}>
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
