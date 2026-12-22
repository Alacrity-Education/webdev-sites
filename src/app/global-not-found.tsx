import type { Metadata } from 'next'

import { Document, siteMetadata } from '@/components/Document'
import { PageHead } from '@/components/PageHead'
import { Links } from '@/components/Text'
import { T } from '@/lib/i18n'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.ro.notFound} | ${T.ro.name}`,
  description: T.ro.notFoundText,
}

/** One 404 page for both languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="ro">
      <PageHead title={T.ro.notFound} lead={T.ro.notFoundText} />
      <div className="block">
        <div className="wrap">
          <Links
            lang="ro"
            links={[
              { label: 'Pagina de pornire', href: '/' },
              { label: 'Noutăți', href: '/noutati' },
              { label: 'Program și contact', href: '/contact' },
            ]}
          />
          <div lang="hu" className="other-lang">
            <h2>{T.hu.notFound}</h2>
            <p>{T.hu.notFoundText}</p>
            <Links
              lang="hu"
              links={[
                { label: 'Kezdőlap', href: '/hu' },
                { label: 'Hírek', href: '/hu/hirek' },
                { label: 'Nyitvatartás és kapcsolat', href: '/hu/kapcsolat' },
              ]}
            />
          </div>
        </div>
      </div>
    </Document>
  )
}
