import type { Metadata, Viewport } from 'next'
import { Overpass } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

// Overpass descends from road-sign lettering.
const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Darom Eurosat: transport rutier de marfă', template: '%s | Darom Eurosat' },
  description: 'Darom Eurosat: transport rutier de marfă în România și în toată Europa, depozit de 350 mp și service pentru autotractoare și semiremorci.',  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: '/brand/favicon.svg' },
  openGraph: {
    locale: 'ro_RO', type: 'website', siteName: 'Darom Eurosat',
    images: [{ url: '/brand/harta-transport.png', width: 1200, height: 630, alt: 'Harta zonelor de transport Darom Eurosat' }],
  },
}
export const viewport: Viewport = { themeColor: '#003366' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
