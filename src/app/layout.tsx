import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Inter-Expres Câmpulung Muscel: transport de marfă și vânzare piese auto', template: '%s | Inter-Expres' },
  description: 'Inter-Expres, Câmpulung Muscel: transport rutier de marfă intern și internațional, piese auto en-gross și en-detail. Telefoane, adrese și program.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: {
    locale: 'ro_RO', type: 'website', siteName: 'Inter-Expres',
    images: [{ url: '/brand/inter-expres-camion.png', width: 1200, height: 630, alt: 'Desen: un camion pe a cărui semiremorcă scrie „Transportăm marfă și vindem piese auto, din Câmpulung Muscel”' }],
  },
}
export const viewport: Viewport = { themeColor: '#0d4a5a' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
