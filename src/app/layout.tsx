import type { Metadata, Viewport } from 'next'
import { Alegreya_Sans } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/site/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_NAME, SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'
import './site-menu.css'

// latin-ext carries ă, ș and ț. Several faces have no ș or ț at all: check before changing this one.
const text = Alegreya_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700', '800'], variable: '--font-text', display: 'swap' })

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
  // An unofficial proposal: it must never compete with the centre's own site.
  robots: { index: false, follow: false },
  title: SITE_TITLE,
  description: `${SITE_NAME}: ${SITE_TAGLINE}.`,
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/logo.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
  twitter: { card: 'summary_large_image' },
}
