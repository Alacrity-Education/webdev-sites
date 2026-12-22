import type { Metadata, Viewport } from 'next'
import { Commissioner, Faculty_Glyphic } from 'next/font/google'
import type { ReactNode } from 'react'

import '@/app/site-menu.css'
import '@/app/globals.css'

import type { Lang } from './routes'

// Headings echo the flared capitals of the logo.
const display = Faculty_Glyphic({ subsets: ['latin', 'latin-ext'], weight: '400', variable: '--font-display', display: 'swap' })
const body = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' })

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/favicon.svg' },
}
export const siteViewport: Viewport = { themeColor: '#ffffff' }

export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={`${display.variable} ${body.variable}`}>
    <body>{children}</body>
  </html>
)
