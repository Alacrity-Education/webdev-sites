import type { Metadata, Viewport } from 'next'
import { Sofia_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Autogara Romdantrans, Bârlad: orarul curselor', template: '%s | Autogara Romdantrans' },
  description: 'Orarul curselor din Autogara Romdantrans Bârlad, cu stații și ore, căutare după localitate, rezervări și închirieri de autocare.',
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#18446d' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
