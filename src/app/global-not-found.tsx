import type { Metadata } from 'next'

import { Document } from '@/components/Document'
import { company, getMenu, pagePath } from '@/data'
import { LANGS, T } from '@/lib/i18n'
import { siteMetadata } from '@/lib/meta'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.hu.notFound} | ${company.name}`,
  description: T.hu.notFoundText,
}

/** One 404 page for both languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="hu">
      {LANGS.map((lang) => (
        <section key={lang} lang={lang} className="section">
          <div className="wrap">
            {lang === 'hu' ? <h1>{T[lang].notFound}</h1> : <h2>{T[lang].notFound}</h2>}
            <p className="lead">{T[lang].notFoundText}</p>
            <p className="actions">
              {getMenu(lang).items.map((l) => (
                <a key={l.label} className="button" href={l.href ?? pagePath(lang, 'products')}>{l.label}</a>
              ))}
            </p>
          </div>
        </section>
      ))}
    </Document>
  )
}
