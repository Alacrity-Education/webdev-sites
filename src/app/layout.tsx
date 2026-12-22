import type { Metadata, Viewport } from 'next'
import { Baloo_2, Source_Sans_3 } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/site/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_FULL_NAME, SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'
import './site-menu.css'

// latin-ext carries ă, ș and ț. Baloo 2 is also the heading face of the association's own website.
const display = Baloo_2({
  subsets: ['latin', 'latin-ext'],
  weight: ['700'],
  variable: '--font-display',
  display: 'swap',
})
const text = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-text',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${display.variable} ${text.variable}`}>
      <body>
        <a href="#continut" className="skip">
          Sari la conținut
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // An unofficial proposal: it must never compete with the association's own site.
  robots: { index: false, follow: false },
  title: SITE_TITLE,
  description: `${SITE_FULL_NAME}: ${SITE_TAGLINE}.`,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  twitter: { card: 'summary_large_image' },
}
