import type { Metadata } from 'next'

import { Document, siteMetadata } from '@/components/Document'
import { PageHead } from '@/components/PageHead'
import { Links } from '@/components/Text'
import { BASE, LANGS, NEWS, T } from '@/lib/i18n'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.hu.notFound} | ${T.hu.name}`,
  description: T.hu.notFoundText,
}

const LABELS = { hu: ['Kezdőlap', 'Hírek'], ro: ['Pagina principală', 'Noutăți'], en: ['Home page', 'News'] }
const links = (l: (typeof LANGS)[number]) => [{ label: LABELS[l][0]!, href: BASE[l] || '/' }, { label: LABELS[l][1]!, href: NEWS[l] }]

/** One 404 page for all languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="hu">
      <PageHead title={T.hu.notFound} lead={T.hu.notFoundText} />
      <div className="block">
        <div className="wrap">
          <Links lang="hu" links={links('hu')} />
          {(['ro', 'en'] as const).map((l) => (
            <div key={l} lang={l} className="other-lang">
              <h2>{T[l].notFound}</h2>
              <p>{T[l].notFoundText}</p>
              <Links lang={l} links={links(l)} />
            </div>
          ))}
        </div>
      </div>
    </Document>
  )
}
