import type { Metadata, Viewport } from 'next'
import { Rubik } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Rubik({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Complex Sportiv Delmadi Piatra Neamț: bazin de înot, cursuri, saune', template: '%s | Delmadi Piatra Neamț' },
  description: 'Bazin de înot acoperit în Piatra Neamț: program, tarife, cursuri de înot pentru copii și adulți, aquagym, saune, masaj și hotel.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: {
    locale: 'ro_RO', type: 'website', siteName: 'Complex Sportiv Delmadi',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'Bazinul de înot al Complexului Sportiv Delmadi' }],
  },
}
export const viewport: Viewport = { themeColor: '#5cb3f6' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
