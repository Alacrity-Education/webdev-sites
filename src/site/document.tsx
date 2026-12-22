import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'

import type { Lang } from './content'

import '@/app/globals.css'

// latin-ext carries ă, ș and ț.
const font = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

/** One root document per language, so <html lang> is right. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html lang={lang} className={font.variable} data-scroll-behavior="smooth">
    <body>{children}</body>
  </html>
)

/** Header, page and footer. `twin` is the address of the same page in the other language. */
export const Shell: React.FC<{ lang: Lang; twin: string; children: React.ReactNode }> = ({ lang, twin, children }) => (
  <>
    <Header lang={lang} twin={twin} />
    <main id="continut">{children}</main>
    <Footer lang={lang} />
  </>
)

export const siteViewport: Viewport = { themeColor: '#780f20' }

export const siteMetadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // A prototype that carries a real hotel's name: never index it.
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: SITE_TAGLINE,
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.png', sizes: '64x64' }] },
  twitter: { card: 'summary_large_image' },
}
