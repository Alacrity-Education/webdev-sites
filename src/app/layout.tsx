import type { Metadata } from 'next'
import { Bricolage_Grotesque } from 'next/font/google'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'
import '@/Header/site-menu.css'
import './(frontend)/globals.css'

// latin-ext carries ă, ș and ț.
const face = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-face',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={face.variable} lang="ro">
      <head>
        <link href="/favicon.ico" rel="icon" sizes="48x48" />
        <link href="/apple-icon.png" rel="apple-touch-icon" />
      </head>
      <body>
        <Header />
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // A redesign proposal under a real institution's name: keep it out of search
  // results (scripts/build.sh sends the same as a header).
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: `${SITE_TAGLINE}.`,
  twitter: { card: 'summary_large_image' },
}
