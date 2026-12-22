import type { Metadata } from 'next'
import { Document, siteMetadata } from '@/site/Document'
import { href, LANGS, T } from '@/site/i18n'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.ro.notFound} | ${T.ro.name}`,
  description: T.ro.notFoundText,
}

/** One 404 page for the three languages: the server cannot tell which one was being read. */
export default function NotFound() {
  return (
    <Document lang="ro">
      <header className="head">
        <div className="wrap">
          <h1>{T.ro.notFound}</h1>
        </div>
      </header>
      <div className="section">
        <div className="wrap three">
          {LANGS.map((l) => (
            <div key={l} lang={l}>
              <h2 className="h3">{T[l].notFound}</h2>
              <p>{T[l].notFoundText}</p>
              <p>
                <a href={href(l, 'home')}>{T[l].home}</a> · <a href={href(l, 'programme')}>{T[l].monthly}</a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </Document>
  )
}
