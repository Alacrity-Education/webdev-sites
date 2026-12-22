import type { Metadata, Viewport } from 'next'
import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'
import type { ReactNode } from 'react'

import '@/app/site-menu.css'
import '@/app/globals.css'

import type { Lang } from './types'

const body = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-body', display: 'swap' })
const head = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-head', display: 'swap' })

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/icon.png' },
  robots: { index: false, follow: false },
}
export const siteViewport: Viewport = { themeColor: '#00663a' }

export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html className={`${body.variable} ${head.variable}`} lang={lang}>
    <body>{children}</body>
  </html>
)
