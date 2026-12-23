import type { Metadata, Viewport } from 'next'
import { Overpass } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

// Overpass descends from the lettering of road signs.
const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Labirint Com, Frătăuții Vechi: transport de marfă, service, vopsitorie, ITP', template: '%s | Labirint Com, Frătăuții Vechi' },
  description: 'Labirint Com, Frătăuții Vechi, județul Suceava: transport intern și internațional de marfă, service auto pentru mașini mici și camioane, vopsitorie și ITP.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { locale: 'ro_RO', type: 'website', siteName: 'Labirint Com', images: [{ url: '/brand/labirint-com.png', width: 1200, height: 630, alt: 'Sigla Labirint Com și un camion într-un labirint' }] },
}
export const viewport: Viewport = { themeColor: '#d10000' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
