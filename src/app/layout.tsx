import type { Metadata } from 'next'
import { Montserrat, Source_Sans_3 } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
// Montserrat is close to the lettering of the club's badge.
const head = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--f-head',
  display: 'swap',
})
const text = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600', '700'],
  variable: '--f-text',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${head.variable} ${text.variable}`} lang="ro">
      <head>
        <link href="/favicon.png" rel="icon" type="image/png" />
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
  // An unofficial prototype under a real organisation's name: never indexed.
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: SITE_TAGLINE,
  twitter: { card: 'summary_large_image' },
}
