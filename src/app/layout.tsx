import type { Metadata } from 'next'
import { Jost } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { SITE_NAME, SITE_URL } from '@/utilities/siteMetadata'
import './globals.css'

// Round, geometric capitals like the hand-drawn ones of the logo. latin-ext carries ș, ț and ă.
const sans = Jost({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  variable: '--f-sans',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="ro">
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
  openGraph: { images: ['/og-consild.jpg'] },
  twitter: { card: 'summary_large_image' },
}
