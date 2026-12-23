import type { Metadata } from 'next'
import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { SITE_NAME, SITE_URL } from '@/site/strings'
import './globals.css'

// latin-ext carries ș and ț. The narrow cut follows the company's name in its logo.
const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
const narrow = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-narrow', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', images: ['/og.jpg'] },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${narrow.variable}`} lang="ro">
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
