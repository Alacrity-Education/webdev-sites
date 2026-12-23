import type { Metadata } from 'next'

import { Document } from '@/components/Document'
import { company, getMenu } from '@/data'
import { LANGS, T } from '@/lib/i18n'
import { siteMetadata } from '@/lib/meta'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.ro.notFound} | ${company.name}`,
  description: T.ro.notFoundText,
}

/** One 404 page for all languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="ro">
      <div className="page-head">
        <div className="wrap"><h1>{T.ro.notFound}</h1></div>
      </div>
      {LANGS.map((lang) => {
        const { items, cta } = getMenu(lang)
        return (
          <section key={lang} lang={lang} className="section">
            <div className="wrap">
              {lang !== 'ro' && <h2>{T[lang].notFound}</h2>}
              <p>{T[lang].notFoundText}</p>
              <p className="actions">{[...items, cta].map((l) => <a key={l.label} className="button" href={l.href}>{l.label}</a>)}</p>
            </div>
          </section>
        )
      })}
    </Document>
  )
}
