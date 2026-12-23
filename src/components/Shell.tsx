import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import { getPages } from '@/data/site'
import { word } from '@/i18n'
import type { Lang } from '@/types'

/** <html> of one language, with header and footer. Each language has its own root layout. */
export const Shell = async ({ lang, children }: { lang: Lang; children: React.ReactNode }) => {
  const pairs = Object.fromEntries((await getPages()).map((p) => [p.slug === 'home' ? '/' : `/${p.slug}`, p.alt]))
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#continut">
          {word(lang, 'skip')}
        </a>
        <Header lang={lang} pairs={pairs} />
        <main id="continut">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
