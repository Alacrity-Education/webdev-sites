import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/site/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_NAME, SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'
import './site-menu.css'

// latin-ext carries ă, ș and ț. Barlow is close to the narrow, squared letters of the logo.
const text = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--font-text', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={text.variable}>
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
  // An unofficial proposal: it must never compete with the institution's own site.
  robots: { index: false, follow: false },
  title: SITE_TITLE,
  description: `${SITE_NAME}: ${SITE_TAGLINE}.`,
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }], apple: '/apple-touch-icon.png' },
  twitter: { card: 'summary_large_image' },
}
