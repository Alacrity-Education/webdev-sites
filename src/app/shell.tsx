import React from 'react'
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from 'next/font/google'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import './(frontend)/globals.css'

const text = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-text', display: 'swap' })
const display = Sofia_Sans_Extra_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['700', '800'], variable: '--font-display', display: 'swap' })

/** The page frame both languages share. Each language has its own root layout so <html lang> is right. */
export const Shell: React.FC<{ lang: 'ro' | 'en'; children: React.ReactNode }> = ({ lang, children }) => (
  <html lang={lang} className={`${text.variable} ${display.variable}`}>
    <body>
      <a href="#continut" className="skip">
        {lang === 'en' ? 'Skip to content' : 'Sari la conținut'}
      </a>
      <Header lang={lang} />
      <main id="continut">{children}</main>
      <Footer lang={lang} />
    </body>
  </html>
)
