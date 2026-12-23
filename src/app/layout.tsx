import type { Metadata, Viewport } from 'next'
import { Jost } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Jost({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Ferest Oradea: transport național și internațional de marfă', template: '%s | Ferest Oradea' },
  description: 'Transport rutier de marfă către toate țările UE, cu plecări între Italia și România: încărcări complete, parțiale și groupage. Telefon 0744 549 319.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Ferest Oradea', images: [{ url: '/brand/share.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#8d0009' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
