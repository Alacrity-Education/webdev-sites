import type { Metadata } from 'next'
import React from 'react'
import type { Lang } from '@/types'
import { getSite } from '@/data/site'
import { sans } from './font'
import { SITE_NAME, SITE_URL } from './strings'
import '@/app/globals.css'

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real building's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

export async function Root({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const { ui } = await getSite(lang)
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#content">
          {ui.skip}
        </a>
        {children}
      </body>
    </html>
  )
}
