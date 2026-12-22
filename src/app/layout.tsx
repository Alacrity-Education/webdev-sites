import type { Metadata } from 'next'
import React from 'react'
import { Ysabeau_Office } from 'next/font/google'

import './globals.css'
import '@/site/site-menu.css'
import { SiteFooter } from '@/site/SiteFooter'
import { SiteHeader } from '@/site/SiteHeader'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'

const sans = Ysabeau_Office({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <head>
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <SiteHeader />
        <main id="continut">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: `${SITE_TAGLINE}.`,
  twitter: { card: 'summary_large_image' },
}
