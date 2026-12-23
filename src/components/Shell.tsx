import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Lang } from '@/types'
import { RequestBar } from './RequestBar'
import { T } from './strings'

/** Header, content and footer of every page. `other` is the same page in the other language. */
export const Shell: React.FC<{ lang: Lang; other: string; children: React.ReactNode }> = ({ lang, other, children }) => (
  <>
    <a className="skip" href="#continut">
      {T[lang].skip}
    </a>
    <Header lang={lang} other={other} />
    <main id="continut">{children}</main>
    <Footer lang={lang} />
    <RequestBar lang={lang} />
  </>
)
