import { Figtree } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'

// latin-ext carries ă, ș and ț.
const figtree = Figtree({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-figtree',
  display: 'swap',
})

/** The <html> of every page, 404 included. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={figtree.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
