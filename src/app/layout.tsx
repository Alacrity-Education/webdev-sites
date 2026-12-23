import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Transdadu, Cluj-Napoca: transport de marfă intern și internațional', template: '%s | Transdadu' },
  description: 'TRANSDADU SRL, Cluj-Napoca: transport de marfă intern și internațional. Telefon / fax: 0264 598 879.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Transdadu', images: [{ url: '/brand/share.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#233aad' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
