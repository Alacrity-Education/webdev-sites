import type { Metadata } from 'next'
import { Jost } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import type { Lang, Page } from '@/types'
import { addressOf, SITE_NAME, SITE_URL, T } from './strings'
import '@/app/globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
const sans = Jost({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

/** The whole document, once per language. The header is drawn by each page: its language switch leads to the same page. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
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

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home' || page.slug === 'en'
  const title = home ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const path = addressOf(page.slug)
  const [ro, en] = page.lang === 'ro' ? [path, addressOf(page.other)] : [addressOf(page.other), path]
  return {
    title,
    description,
    alternates: { canonical: path, languages: { ro, en } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'ro' ? 'ro_RO' : 'en_US',
      title,
      description,
      url: path,
      images: ['/og.jpg'],
    },
  }
}
