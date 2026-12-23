import type { Metadata, Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Instrument_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Ako Cecic: transport internațional de mărfuri și ADR', template: '%s | Ako Cecic' },
  description: 'Transport internațional de mărfuri generale și transport ADR specializat: România, Slovacia, Austria, Cehia. Informații din aprilie 2025.',
  formatDetection: { email: false },
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Ako Cecic', images: [{ url: '/brand/share.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#0f4a4e' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
