import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getStrings, langOf } from '@/data/site'
import { sans } from '../font'
import '../globals.css'

type Props = { children: React.ReactNode; params: Promise<{ path?: string[] }> }

/** One root layout for the four languages: the first part of the address gives the language. */
export default async function RootLayout({ children, params }: Props) {
  const { path } = await params
  const lang = langOf(path)
  const t = await getStrings(lang)
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#continut">
          {t.skip}
        </a>
        <Header lang={lang} path={path} t={t} />
        <main id="continut">{children}</main>
        <Footer t={t} />
      </body>
    </html>
  )
}
