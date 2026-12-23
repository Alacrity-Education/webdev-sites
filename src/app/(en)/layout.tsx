import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'
import { sans } from '@/site/fonts'

import '../site-menu.css'
import '../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Manolo', template: '%s | Manolo Arad' },
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body><Shell lang="en">{children}</Shell></body>
    </html>
  )
}
