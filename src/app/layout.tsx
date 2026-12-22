import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const font = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/favicon.svg' },
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#952828' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={font.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
