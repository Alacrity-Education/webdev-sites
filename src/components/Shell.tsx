import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { T } from '@/utilities/labels'

/** Everything around a page. `pair` is the address of the same page in the other language. */
export const Shell: React.FC<{ lang: Lang; pair: string; children: React.ReactNode }> = ({ lang, pair, children }) => (
  <>
    <a className="skip" href="#continut">
      {T[lang].skip}
    </a>
    <Header lang={lang} pair={pair} />
    <main id="continut">{children}</main>
    <Footer lang={lang} />
  </>
)
