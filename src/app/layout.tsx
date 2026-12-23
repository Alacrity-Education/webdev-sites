import type { Metadata, Viewport } from 'next'
import { Overpass } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Paul Trans: transport de marfă și casă de expediții în Timișoara', template: '%s | Paul Trans' },
  description: 'Transport rutier de marfă în România și în Europa, casă de expediții, distribuție, depozitare și service pentru camioane la Timișoara. Telefon 0766 060 384.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Paul Trans', images: [{ url: '/brand/share.jpg', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
