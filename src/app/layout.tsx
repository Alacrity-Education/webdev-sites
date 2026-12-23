import type { Metadata, Viewport } from 'next'
import { Blinker } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Blinker({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Kargo Express: transport de marfă, colete și persoane, Brad', template: '%s | Kargo Express' },
  description: 'Transport de marfă până la 3,5 t, curierat, transport de persoane și rent a car. Sediul în Brad, județul Hunedoara. Telefon 0745 572 945.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Kargo Express', images: [{ url: '/brand/share.png', width: 1200, height: 630, alt: 'Kargo Express' }] },
}
export const viewport: Viewport = { themeColor: '#960000' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
