import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import '@/app/site-menu.css'
import '@/app/globals.css'

import type { Lang } from './routes'

const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' })

/** The picture shown when a link to the site is shared (public/og.jpg). */
export const shareImage = (lang: Lang) => ({ url: '/og.jpg', width: 1200, height: 630, alt: lang === 'ro' ? 'Autosport: service, piese și ATV-uri în Miercurea-Ciuc, cu desenul unei mașini de teren' : 'Autosport: szerviz, alkatrészek és ATV-k Miercurea-Ciucban (Csíkszereda), egy terepjáró rajzával; a kép szövege román' })

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Autosport', locale: 'ro_RO', images: [shareImage('ro')] },
  twitter: { card: 'summary_large_image' },
}
export const siteViewport: Viewport = { themeColor: '#036faf' }

export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <body>{children}</body>
  </html>
)
