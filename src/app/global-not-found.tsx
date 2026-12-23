import type { Metadata } from 'next'

import type { MenuItem } from '@/components/SiteMenu'
import { Document } from '@/components/Document'
import { company, getMenu } from '@/data'
import { LANGS, T } from '@/lib/i18n'
import { siteMetadata } from '@/lib/meta'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.ro.notFound} | ${company.name}`,
  description: T.ro.notFoundText,
}

/** A group has no page of its own: its first link is the group's page. */
const hrefOf = (i: MenuItem): string | undefined => {
  const first = i.children?.[0]
  return i.href ?? (first && 'href' in first ? first.href : undefined)
}

/** One 404 page for both languages: the server cannot tell which one the visitor was reading. */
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
              {lang === 'hu' && <h2>{T.hu.notFound}</h2>}
              <p>{T[lang].notFoundText}</p>
              <p className="actions">{[...items.filter((i) => !i.href?.includes('#')), cta].map((l) => <a key={l.label} className="button" href={hrefOf(l)}>{l.label}</a>)}</p>
            </div>
          </section>
        )
      })}
    </Document>
  )
}
