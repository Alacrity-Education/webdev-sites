import type { Metadata } from 'next'
import { Archivo, Literata } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getSite } from '@/data'
import { SITE_URL } from '@/lib/meta'
import './globals.css'

// latin-ext carries ă, ș and ț.
const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-sans', display: 'swap' })
const serif = Literata({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <a href="#continut" className="skip">Sari la conținut</a>
        <Header nav={getSite().nav} />
        <main id="continut" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real institution's name stays out of search results.
  robots: { index: false, follow: false },
}
