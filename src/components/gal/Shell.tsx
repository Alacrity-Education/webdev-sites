import { Cabin } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'

// latin-ext carries ă, ș and ț.
const cabin = Cabin({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-cabin',
  display: 'swap',
})

/** The <html> of every page, 404 included. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={cabin.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
