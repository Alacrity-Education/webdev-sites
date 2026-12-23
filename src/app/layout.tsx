import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Daghemana: închirieri autocare și microbuze, Câmpia Turzii', template: '%s | Daghemana' },
  description: 'Autocare de 53–56 de persoane și microbuze de 19–22 de persoane din Câmpia Turzii. Orarul curselor din autogară și telefoanele Daghemana.',
  openGraph: { siteName: 'Daghemana', locale: 'ro_RO', type: 'website', images: [{ url: '/images/og-autocar.jpg', width: 1200, height: 630 }] },
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#fcdb00' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
