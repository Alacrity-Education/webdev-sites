import { Libre_Franklin } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'

// latin-ext carries ă, ș and ț.
const franklin = Libre_Franklin({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-franklin',
  display: 'swap',
})

/** The <html> of every page, 404 included. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={franklin.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
