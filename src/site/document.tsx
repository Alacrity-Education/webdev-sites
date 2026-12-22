import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import '@/app/site-menu.css'
import '@/app/globals.css'

import type { Lang } from './routes'

const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' })

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/brand/favicon.svg' },
}
export const siteViewport: Viewport = { themeColor: '#036faf' }

export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <body>{children}</body>
  </html>
)
