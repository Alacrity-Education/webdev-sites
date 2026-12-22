import type { Metadata } from 'next'
import { Red_Hat_Text } from 'next/font/google'
import React from 'react'

import { getLab } from '@/data/site'
import { SITE_NAME, SITE_URL } from '@/utilities/siteMetadata'
import './globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
const sans = Red_Hat_Text({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

/** The whole document around a page. One for each language, so that <html lang> is right. */
export const Shell: React.FC<{ lang: 'ro' | 'en'; header: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }> = async ({
  lang,
  header,
  footer,
  children,
}) => {
  const { theme } = await getLab()
  const colours = Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--${k}`, v]))
  return (
    <html className={sans.variable} lang={lang} style={colours as React.CSSProperties}>
      <body>
        <a className="skip" href="#continut">
          {lang === 'ro' ? 'Sari la conținut' : 'Skip to content'}
        </a>
        {header}
        <main id="continut">{children}</main>
        {footer}
      </body>
    </html>
  )
}

export const shellMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}
