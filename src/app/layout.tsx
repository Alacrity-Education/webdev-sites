import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'SOSAN, Baia Mare: transport intern și internațional de mărfuri', template: '%s | SOSAN' },
  description: 'SOSAN S.R.L., Baia Mare: transport intern și internațional de mărfuri generale și casă de expediții, din 2006. Telefon: 0745 133 230.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'SOSAN', images: [{ url: '/brand/share.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#070567' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
