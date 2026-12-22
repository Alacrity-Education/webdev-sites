import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/mav/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_NAME, SITE_TITLE } from '@/utilities/siteMetadata'
import './site-menu.css'
import './globals.css'

// latin-ext carries ă, ș and ț.
const text = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--font-text', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={text.variable}>
      <body>
        <a href="#continut" className="skip">
          Sari la conținut
        </a>
        <SiteHeader />
        <main id="continut">{children}</main>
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
  description: `${SITE_NAME}: program, tarife, expoziții, colecție și cataloage.`,
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
  twitter: { card: 'summary_large_image' },
}
