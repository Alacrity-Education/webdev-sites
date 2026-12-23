import type { Metadata } from 'next'
import { Sofia_Sans, Sofia_Sans_Semi_Condensed } from 'next/font/google'
import React from 'react'

import { getAddresses } from '@/data/site'
import type { Lang, Page } from '@/types'
import { LOCALE, SITE_NAME, SITE_URL, T } from './strings'
import '@/app/globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
const head = Sofia_Sans_Semi_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-head', display: 'swap' })

/** The whole document, once per language. Header and footer are drawn by each page. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <html className={`${sans.variable} ${head.variable}`} lang={lang}>
    <body>
      <a className="skip" href="#content">
        {T[lang].skip}
      </a>
      {children}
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

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const title = page.key === 'home' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const url = `/${page.slug}`
  return {
    title,
    description,
    alternates: { canonical: url, languages: await getAddresses(page.key) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: LOCALE[page.lang], title, description, url, images: ['/images/distribuire.jpg'] },
  }
}
