import type { Metadata, Viewport } from 'next'
import { Alegreya_Sans } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/muzeu/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_NAME, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'
import './site-menu.css'

// latin-ext carries ă, ș and ț.
const text = Alegreya_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '700', '800'],
  style: ['normal', 'italic'],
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
  description: `${SITE_NAME}: program, expoziții, evenimente și istoria Palatului Episcopal din Galați.`,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  twitter: { card: 'summary_large_image' },
}
