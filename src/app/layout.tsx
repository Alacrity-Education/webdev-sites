import { Jost } from 'next/font/google'
import type React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { siteMetadata } from '@/lib/meta'
import './site-menu.css'
import './globals.css'

// Close to the lettering of "Marmură & Granit" in the company's logo. latin-ext carries ă, ș and ț.
const sans = Jost({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], variable: '--font-sans', display: 'swap' })

export const metadata = siteMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <head>
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link href="/favicon.ico" rel="alternate icon" sizes="32x32" />
      </head>
      <body>
        <a href="#continut" className="skip">Sari la conținut</a>
        <Header />
        <main id="continut" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
