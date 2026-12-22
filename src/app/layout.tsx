import type { Metadata, Viewport } from 'next'
import { Fira_Sans } from 'next/font/google'
import React from 'react'

import { Shell } from '@/components/Shell'
import { SITE_NAME, siteURL } from '@/lib/site'

import './globals.css'

const font = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], display: 'swap', variable: '--font' })

export const viewport: Viewport = { themeColor: '#ffffff' }

export const metadata: Metadata = {
  metadataBase: new URL(siteURL()),
  title: SITE_NAME,
  // A prototype that carries a real organisation's name: never index it.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={font.variable}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  )
}
