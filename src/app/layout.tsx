import type { Metadata, Viewport } from 'next'
import { Libre_Franklin } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Doral Steel: transporturi agabaritice, Bistrița', template: '%s | Doral Steel' },
  description: 'Transport agabaritic, intern și internațional, însoțire și autorizații. Doral Steel, Bistrița. Telefon +40 799 865 737.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Doral Steel', images: [{ url: '/brand/share.jpg', width: 1200, height: 630, alt: 'Camion cu o ladă mare din lemn pe trailer' }] },
}
export const viewport: Viewport = { themeColor: '#f58634' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
