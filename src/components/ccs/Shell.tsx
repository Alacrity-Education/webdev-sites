import { Archivo } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'

// One family for everything; latin-ext carries ă, ș and ț.
const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-archivo',
  display: 'swap',
})

/** The <html> of every page, 404 included. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
