import React from 'react'
import { getSite, getTexts } from '@/data/site'
import type { Lang } from '@/lib/i18n'
import { tel } from '@/utilities/phone'
import '@/app/site-menu.css'
import '@/app/globals.css'
import { Footer } from './Footer'
import { sans } from './fonts'
import { Header } from './Header'
import { PhoneIcon } from './Text'

/** The whole page around the content; each language has its own root layout. */
export async function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [t, site] = await Promise.all([getTexts(lang), getSite(lang)])
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#continut">
          {t.ui.skip}
        </a>
        <Header lang={lang} />
        <main id="continut">{children}</main>
        <Footer lang={lang} />
        {/* Phones and tablets: the number stays in reach on every page. */}
        <a className="callbar" href={tel(site.phone)}>
          <PhoneIcon />
          <span>{t.ui.order}</span> <strong className="nowrap">{site.phone}</strong>
        </a>
      </body>
    </html>
  )
}
