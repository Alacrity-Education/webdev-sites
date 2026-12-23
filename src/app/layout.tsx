import type { Metadata } from 'next'
import { Commissioner } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { SITE_NAME, SITE_URL } from '@/utilities/siteMetadata'
import './globals.css'

// latin-ext carries ș and ț. The flare axis gives headings the widening strokes of letters cut in stone.
const sans = Commissioner({ subsets: ['latin', 'latin-ext'], axes: ['FLAR'], variable: '--f-sans', display: 'swap' })

// The December 2026 offer ends by the clock in Romania. Set before the page is drawn, so nothing jumps;
// globals.css shows .offer-on or .offer-over.
const OFFER = `(function(){function c(){var d=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Bucharest'});if(d>'2026-12-31')document.documentElement.setAttribute('data-offer','over')}c();document.addEventListener('visibilitychange',c)})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="ro" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: OFFER }} />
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
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}
