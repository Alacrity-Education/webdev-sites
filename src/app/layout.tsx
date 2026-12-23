import type { Metadata, Viewport } from 'next'
import { Urbanist } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Urbanist({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Cargosfera: transport rutier de marfă, Timișoara', template: '%s | Cargosfera' },
  description: 'Transport rutier de marfă în regim expres sau de grupaj, mărfuri ADR și transport frigorific, de la 1 palet la 33 de paleți. Telefon 0745 366 834.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Cargosfera', images: [{ url: '/brand/share.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#222629' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
