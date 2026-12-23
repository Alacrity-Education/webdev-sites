import type { Metadata } from 'next'
import { Overpass } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { SITE_NAME, SITE_URL } from '@/site/strings'
import './globals.css'

// latin-ext carries ș and ț. Overpass comes from the lettering of road signs.
const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { images: ['/og.jpg'] },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <a className="skip" href="#content">
          Sari la conținut
        </a>
        {children}
        <Footer />
      </body>
    </html>
  )
}
