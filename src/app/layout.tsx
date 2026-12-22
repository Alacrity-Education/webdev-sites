import type { Metadata } from 'next'
import { Literata, Sofia_Sans, Sofia_Sans_Extra_Condensed } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
const display = Sofia_Sans_Extra_Condensed({
  subsets: ['latin', 'latin-ext'],
  variable: '--f-display',
  display: 'swap',
})
const serif = Literata({ subsets: ['latin', 'latin-ext'], variable: '--f-serif', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${display.variable} ${serif.variable}`} lang="ro">
      <head>
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // An unofficial prototype under a real institution's name: never indexed.
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: SITE_TAGLINE,
  twitter: { card: 'summary_large_image' },
}
