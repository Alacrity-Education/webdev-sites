import type { Metadata } from 'next'

import { LANGS, T } from '@content/texts'
import { Document } from '@/components/Document'
import { menu, meta } from '@/site/routes'

export { viewport } from '@/components/Document'
export const metadata: Metadata = {
  ...meta('ro', 'home'),
  title: `${T.ro.ui.notFound} | MG TRANS Sibiu`,
  description: T.ro.ui.notFoundText,
  alternates: undefined,
}

/** One 404 page for the three languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document l="ro">
      <div className="wrap section missing">
        {LANGS.map((l) => {
          const Title = l === 'ro' ? 'h1' : 'h2'
          return (
            <section key={l} lang={l}>
              <Title>{T[l].ui.notFound}</Title>
              <p>{T[l].ui.notFoundText}</p>
              <ul>{menu(l).map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
            </section>
          )
        })}
      </div>
    </Document>
  )
}
