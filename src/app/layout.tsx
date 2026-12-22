import type { Metadata, Viewport } from 'next'
import { Alegreya_Sans } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/muzeu/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_DESCRIPTION, SITE_TITLE } from '@/utilities/siteMetadata'
import './site-menu.css'
import './globals.css'

// latin-ext carries ă, ș, ț and the Hungarian ő and ű of the residents' names.
const text = Alegreya_Sans({
  weight: ['400', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-text',
  display: 'swap',
})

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
  // An unofficial proposal: it must never compete with the museum's own site.
  robots: { index: false, follow: false },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
  twitter: { card: 'summary_large_image' },
}
