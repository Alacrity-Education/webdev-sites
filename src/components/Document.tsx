import { Archivo } from 'next/font/google'
import type React from 'react'

import { Footer } from './Footer'
import { Header } from './Header'
import '@/app/site-menu.css'
import '@/app/globals.css'

// latin-ext carries ă, ș and ț; the width axis gives the wide, sign-like headings.
const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-sans', display: 'swap' })

export const Document = ({ children }: { children: React.ReactNode }) => (
  <html lang="ro" className={sans.variable}>
    <head>
      <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      <link href="/favicon.ico" rel="alternate icon" sizes="48x48" />
    </head>
    <body>
      <a href="#continut" className="skip">Salt la conținut</a>
      <Header />
      <main id="continut" tabIndex={-1}>{children}</main>
      <Footer />
    </body>
  </html>
)
