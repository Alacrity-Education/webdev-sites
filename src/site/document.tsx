import type { Metadata, Viewport } from 'next'
import { Alegreya_Sans, Piazzolla } from 'next/font/google'
import type { ReactNode } from 'react'

import '@/app/site-menu.css'
import '@/app/globals.css'

import type { Lang } from './routes'

const display = Piazzolla({ subsets: ['latin', 'latin-ext'], variable: '--font-display', display: 'swap' })
const body = Alegreya_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], style: ['normal', 'italic'], variable: '--font-body', display: 'swap' })

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/favicon.png' },
}
export const siteViewport: Viewport = { themeColor: '#990026' }

export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={`${display.variable} ${body.variable}`}>
    <body>{children}</body>
  </html>
)
