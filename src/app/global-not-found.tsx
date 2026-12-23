import type { Metadata } from 'next'

import { Document } from '@/components/Document'
import { LANGS, MENU, PAGES, PATHS, T } from '@/lib/i18n'
import { siteMetadata } from '@/lib/meta'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.hu.notFound} | Favorit Trans`,
  description: T.hu.notFoundText,
}

/** One 404 page for both languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="hu">
      {LANGS.map((lang, i) => (
        <section key={lang} lang={lang} className="wrap page-head">
          {i ? <h2>{T[lang].notFound}</h2> : <h1>{T[lang].notFound}</h1>}
          <p>{T[lang].notFoundText}</p>
          <ul className="lines">{PAGES.map((p) => <li key={p}><a href={PATHS[p][lang]}>{MENU[p][lang]}</a></li>)}</ul>
        </section>
      ))}
    </Document>
  )
}
