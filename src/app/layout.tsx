import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getCompany } from '@/data/site'
import { SITE_NAME, SITE_URL } from '@/utilities/siteMetadata'
import './globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
const sans = Archivo({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700', '800'], variable: '--f-sans', display: 'swap' })

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme } = await getCompany()
  const colours = Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--${k}`, v]))
  return (
    <html className={sans.variable} lang="ro" style={colours as React.CSSProperties}>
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
