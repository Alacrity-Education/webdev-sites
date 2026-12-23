import type { Metadata } from 'next'
import { Saira } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Saira({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'GRIGMAN Spedition | Transport rutier de mărfuri, Arbore, Suceava', template: '%s | GRIGMAN Spedition' },
  description: 'Transport rutier intern și internațional de mărfuri generale, din Arbore, județul Suceava. Telefon 0740 15 22 22.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    siteName: 'GRIGMAN Spedition',
    images: [{ url: '/brand/share.jpg', width: 1200, height: 630, alt: 'Trei camioane GRIGMAN Spedition' }],
  },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
