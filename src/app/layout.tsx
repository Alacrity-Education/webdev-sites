import type { Metadata, Viewport } from 'next'
import { Baloo_2, Nunito_Sans } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'

import '@/components/SiteMenu/site-menu.css'
import './globals.css'

const text = Nunito_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-text', display: 'swap' })
const titluri = Baloo_2({ subsets: ['latin', 'latin-ext'], variable: '--font-titluri', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${text.variable} ${titluri.variable}`}>
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <a href="#continut" className="sari">
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const viewport: Viewport = { themeColor: '#ffcf0b', colorScheme: 'light' }

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: `${SITE_TAGLINE}.`,
  twitter: { card: 'summary_large_image' },
}
