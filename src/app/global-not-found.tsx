import type { Metadata } from 'next'

import { T } from '@content/text'
import { Document } from '@/components/Document'
import { LABELS, LANGS, path } from '@/lib/i18n'
import { siteMetadata } from '@/lib/meta'

export const metadata: Metadata = { ...siteMetadata, title: `${T.ro.notFound} | Minden-S`, description: T.ro.notFoundText }

/** One 404 page for all languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="ro">
      {LANGS.map((l) => (
        <section key={l} lang={l} className="wrap head">
          {l === 'ro' ? <h1>{T.ro.notFound}</h1> : <h2>{T[l].notFound}</h2>}
          <p>{T[l].notFoundText} <a href={path(l, 'home')}>{LABELS[l].home}</a></p>
        </section>
      ))}
    </Document>
  )
}
