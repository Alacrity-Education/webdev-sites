import { PT_Sans, PT_Sans_Narrow } from 'next/font/google'
import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { t } from '@/strings'
import type { Lang } from '@/types'
import './globals.css'

// The company's site is set in PT Sans Narrow. latin-ext carries ș, ț, ő and ű.
const sans = PT_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], variable: '--f-sans', display: 'swap' })
const narrow = PT_Sans_Narrow({ subsets: ['latin', 'latin-ext'], weight: '700', variable: '--f-narrow', display: 'swap' })

export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={`${sans.variable} ${narrow.variable}`} lang={lang}>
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
