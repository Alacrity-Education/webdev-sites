import type { Metadata, Viewport } from 'next'
import { Archivo, Caudex } from 'next/font/google'
import React from 'react'
import { SiteFooter, SiteHeader } from '@/muzeu/Chrome'
import { getSiteURL } from '@/utilities/getURL'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import './globals.css'

// latin-ext carries ă, ș and ț. Several display faces (Marcellus, for one) have
// no ș or ț at all: check before changing these.
const display = Caudex({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], variable: '--font-display', display: 'swap' })
const text = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-text', display: 'swap' })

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

export const viewport: Viewport = { themeColor: '#16130f', colorScheme: 'light' }

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // An unofficial proposal: it must never compete with the museum's own site.
  robots: { index: false, follow: false },
  title: SITE_TITLE,
  description: `Muzeul de Istorie Turda: ${SITE_TAGLINE}.`,
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }], apple: '/apple-touch-icon.png' },
  twitter: { card: 'summary_large_image' },
}
