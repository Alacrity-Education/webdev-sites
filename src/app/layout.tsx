import type { Metadata, Viewport } from 'next'
import { Sofia_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

/** The picture shown when a link to the site is shared (public/og.jpg). */
const shareImage = { url: '/og.jpg', width: 1200, height: 630, alt: 'Autogara Romdantrans, Bârlad: orarul curselor, cu fotografia unui microbuz albastru' }

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Autogara Romdantrans, Bârlad: orarul curselor', template: '%s | Autogara Romdantrans' },
  description: 'Orarul curselor din Autogara Romdantrans Bârlad, cu stații și ore, căutare după localitate, rezervări și închirieri de autocare.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Autogara Romdantrans', locale: 'ro_RO', images: [shareImage] },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#18446d' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
