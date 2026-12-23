import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getContact, getUi, versions } from '@/data/site'
import type { Lang } from '@/types'
import { sans } from './fonts'
import '@/app/globals.css'

/** The whole document around a page, in the page's language. */
export async function Shell({ lang, pageKey, children }: { lang: Lang; pageKey: string; children: React.ReactNode }) {
  const [ui, contact, langs] = await Promise.all([getUi(lang), getContact(lang), versions(pageKey)])
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#continut">
          {ui.strings.skip}
        </a>
        <Header contact={contact} lang={lang} langs={langs} ui={ui} />
        <main id="continut">{children}</main>
        <Footer contact={contact} ui={ui} />
      </body>
    </html>
  )
}
