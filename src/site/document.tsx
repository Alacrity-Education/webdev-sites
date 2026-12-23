import type { Metadata } from 'next'
import { Commissioner } from 'next/font/google'
import type { ReactNode } from 'react'
import type { Lang } from './routes'
import { SITE_NAME, SITE_URL, T } from './strings'
import '@/app/globals.css'

// latin-ext carries ș, ț and ő; without it they fall back to another font.
const sans = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

/** The whole document, once per language. Header and footer are drawn by each page. */
export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html className={sans.variable} lang={lang}>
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
