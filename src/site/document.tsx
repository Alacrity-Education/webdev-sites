import type { Metadata, Viewport } from 'next'
import { Rosario } from 'next/font/google'
import type { ReactNode } from 'react'

import '@/app/site-menu.css'
import '@/app/globals.css'

import type { Lang } from './routes'

const sans = Rosario({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/favicon.png' },
}
export const siteViewport: Viewport = { themeColor: '#12695c' }

export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <body>{children}</body>
  </html>
)
