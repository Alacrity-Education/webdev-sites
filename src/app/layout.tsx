import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Obadă Transmontana: curse din Horezu și Râmnicu Vâlcea', template: '%s | Obadă Transmontana' },
  description: 'Traseele Obadă Trans din Horezu și Râmnicu Vâlcea, cu opririle, autogările de plecare și telefoanele pentru ore și rezervări.',
  openGraph: { siteName: 'Obadă Transmontana', locale: 'ro_RO', type: 'website', images: [{ url: '/images/1-flota-obada-930.webp', width: 930, height: 338 }] },
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#14248a' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
