import type { Metadata } from 'next'

import { Document } from '@/components/Document'
import { texts } from '@/content'
import { company, menu } from '@/lib/data'
import { LANGS } from '@/lib/routes'
import { siteMetadata } from '@/lib/meta'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${texts.ro.ui.notFound} | ${company.name}`,
  description: texts.ro.ui.notFoundText,
}

/** One 404 page for all languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="ro">
      {LANGS.map((lang) => {
        const { ui } = texts[lang]
        const Title = lang === 'ro' ? 'h1' : 'h2'
        return (
          <section key={lang} lang={lang} className="wrap section">
            <Title>{ui.notFound}</Title>
            <p>{ui.notFoundText}</p>
            <p className="actions">{menu(lang).map((l) => <a key={l.label} className="button" href={l.href}>{l.label}</a>)}</p>
          </section>
        )
      })}
    </Document>
  )
}
