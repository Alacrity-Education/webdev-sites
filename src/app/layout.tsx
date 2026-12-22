import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { SITE_NAME, SITE_URL } from '@/site/strings'
import './globals.css'

// latin-ext carries ș and ț. The width axis gives headings the broad letters of the logo.
const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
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
