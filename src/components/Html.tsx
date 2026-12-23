import type { Metadata } from 'next'
import { Albert_Sans } from 'next/font/google'
import React from 'react'

import '@/app/globals.css'
import { SITE_NAME, SITE_URL, T } from '@/site/strings'
import type { Lang } from '@/types'
import { Footer } from './Footer'

// latin-ext carries ș and ț. Sen, the font of the company's brochure, draws ș with a cedilla.
const sans = Albert_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { images: ['/og.jpg'] },
  twitter: { card: 'summary_large_image' },
}

export const Html: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={sans.variable} lang={lang}>
    <body>
      <a className="skip" href="#content">
        {T[lang].skip}
      </a>
      {children}
      <Footer lang={lang} />
    </body>
  </html>
)
