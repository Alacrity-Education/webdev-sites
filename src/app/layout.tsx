import type { Metadata, Viewport } from 'next'
import { Sofia_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Tyrael Spedition: transport la timp!', template: '%s | Tyrael Spedition' },
  description: 'Transport național și internațional: mărfuri generale, utilaje agricole, autovehicule, transporturi specializate în construcții. Telefon 0748 170 707.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Tyrael Spedition', images: [{ url: '/brand/share-3.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
