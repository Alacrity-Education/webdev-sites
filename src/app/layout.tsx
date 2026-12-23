import type { Metadata, Viewport } from 'next'
import { Fira_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Exclusiv LV, Satu Mare: transport intern și internațional', template: '%s | Exclusiv LV Satu Mare' },
  description: 'Orarul celor cinci rute Exclusiv LV din Satu Mare și închirieri de microbuze și autocare pentru transport intern și internațional.',
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Exclusiv LV', images: [{ url: '/brand/share.png', width: 1200, height: 630, alt: 'Exclusiv LV' }] },
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#aa0000' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
