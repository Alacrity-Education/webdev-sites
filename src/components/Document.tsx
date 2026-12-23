import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import { getSite } from '@/data/site'
import type { Lang } from '@/types'
import '@/app/globals.css'

/** The whole document around a page. Each language has its own root layout, so <html lang> is right. */
export const Document: React.FC<{ lang: Lang; children: React.ReactNode }> = async ({ lang, children }) => {
  const site = await getSite(lang)
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#main">
          {site.skip}
        </a>
        <Header lang={lang} site={site} />
        <main id="main">{children}</main>
        <Footer lang={lang} site={site} />
      </body>
    </html>
  )
}
