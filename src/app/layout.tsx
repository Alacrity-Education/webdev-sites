import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Mc Daniels: transport de persoane, Satu Mare, Carei și Tășnad', template: '%s | Mc Daniels' },
  description: 'Curse regulate între Satu Mare, Carei, Tășnad și localitățile din jur. Microbuze de 14–30 de locuri și autocare de 50–68 de locuri pentru grupuri.',
  openGraph: { siteName: 'Mc Daniels', locale: 'ro_RO', type: 'website', images: [{ url: '/images/og-mcdaniels.jpg', width: 1200, height: 630 }] },
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#4b2e83' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
