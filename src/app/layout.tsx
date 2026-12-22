import type { Metadata, Viewport } from 'next'
import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/muzeu/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_NAME, SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'
import './site-menu.css'

// latin-ext carries ă, ș and ț.
const text = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-text', display: 'swap' })
const title = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--font-title', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${text.variable} ${title.variable}`}>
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
  // An unofficial proposal: it must never compete with the museum's own site.
  robots: { index: false, follow: false },
  title: SITE_TITLE,
  description: `${SITE_NAME}: ${SITE_TAGLINE}.`,
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  twitter: { card: 'summary_large_image' },
}
