import { Barlow } from 'next/font/google'
import React from 'react'
import { Footer } from '@/components/Footer'
import { T, type Lang } from './strings'
import '@/app/globals.css'

// latin-ext carries ș, ț and ă.
const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })

/** <html> with the footer, for one language. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#content">
        {T[lang].skip}
      </a>
      {children}
      <Footer lang={lang} />
    </body>
  </html>
)
