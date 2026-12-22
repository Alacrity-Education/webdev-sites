import type { Metadata } from 'next'

import { Document, siteMetadata } from '@/components/Document'
import { PageHead } from '@/components/PageHead'
import { Links } from '@/components/Text'
import { getSite, pagePaths } from '@/data'
import { T, type Lang } from '@/lib/i18n'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.hu.notFound} | ${T.hu.name}`,
  description: T.hu.notFoundText,
}

const HOME = { hu: 'Kezdőlap', ro: 'Pagina principală', en: 'Home page' }
const links = (lang: Lang) => [{ label: HOME[lang], href: pagePaths('home')[lang] }, getSite(lang).cta]

/** One 404 page for the three languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="hu">
      <PageHead lang="hu" title={T.hu.notFound} lead={T.hu.notFoundText} />
      <div className="block">
        <div className="wrap">
          <Links lang="hu" links={links('hu')} />
          {(['ro', 'en'] as const).map((lang) => (
            <div key={lang} lang={lang} className="other-lang">
              <h2>{T[lang].notFound}</h2>
              <p>{T[lang].notFoundText}</p>
              <Links lang={lang} links={links(lang)} />
            </div>
          ))}
        </div>
      </div>
    </Document>
  )
}
