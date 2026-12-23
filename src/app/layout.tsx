import type { Metadata, Viewport } from 'next'
import { Overpass } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Copil Trans: microbuz Negrești-Oaș – Baia Mare', template: '%s | Copil Trans' },
  description: 'Orarul curselor Copil Trans între Negrești-Oaș și Baia Mare, prin Orașu Nou și Seini, și transport de persoane la cerere pentru excursii.',
  openGraph: { siteName: 'Copil Trans', locale: 'ro_RO', type: 'website', images: [{ url: '/images/og-copiltrans.png', width: 1200, height: 630 }] },
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
