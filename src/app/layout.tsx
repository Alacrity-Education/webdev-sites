import type { Metadata, Viewport } from 'next'
import { Saira } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

// Squared letters, close to those of the logo; the width axis widens the headings.
const sans = Saira({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Opris Trans: transport de marfă intern și internațional, Satu Mare', template: '%s | Opris Trans, Satu Mare' },
  description: 'Opris Trans, Satu Mare: transport de marfă intern și internațional, grupaj și complet, ADR, agabaritice, depozitare și manipulare.',  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { locale: 'ro_RO', type: 'website', siteName: 'Opris Trans', images: [{ url: '/brand/share-card.png', width: 1200, height: 630, alt: 'Opris Trans, transport de marfă intern și internațional' }] },
}
export const viewport: Viewport = { themeColor: '#0070c0' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
