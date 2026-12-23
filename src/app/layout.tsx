import type { Metadata } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { CallBar } from '@/components/Call'
import { Header } from '@/Header/Component'
import { getFirm } from '@/data/site'
import { SITE_NAME, SITE_URL } from '@/utilities/siteMetadata'
import './globals.css'

// Barlow follows road signs and vehicle lettering; its condensed cut is close to the company's own signs. latin-ext carries ș and ț.
const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
const sign = Barlow_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['700', '800'], variable: '--f-sign', display: 'swap' })

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme } = await getFirm()
  const colours = Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--${k}`, v]))
  return (
    <html className={`${sans.variable} ${sign.variable}`} lang="ro" style={colours as React.CSSProperties}>
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
        <CallBar />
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
