import type { Metadata, Viewport } from 'next'
import { Commissioner } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const font = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/favicon.svg' },
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#2f5f7a' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={font.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
