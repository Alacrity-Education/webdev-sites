import type { Metadata } from 'next'
import { Buttons } from '@/components/Link'
import { Document } from '@/components/Document'
import { SITE_NAME, siteMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `Pagina nu există | ${SITE_NAME}`,
  description: 'Adresa nu există sau s-a schimbat.',
}

/** One page for both languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="ro">
      <div className="page-head">
        <div className="wrap">
          <h1>Pagina nu există</h1>
          <p className="lead">{'Adresa nu există sau s\u2060-\u2060a schimbat.'}</p>
          <Buttons
            actions={[
              { label: 'Prima pagină', href: '/' },
              { label: 'Proiecte', href: '/proiecte' },
            ]}
            lang="ro"
          />
        </div>
      </div>
      <div className="wrap band not-found" lang="en">
        <h2>Page not found</h2>
        <p>This address does not exist or has changed.</p>
        <Buttons
          actions={[
            { label: 'Home page', href: '/en' },
            { label: 'Projects', href: '/en/projects' },
          ]}
          lang="en"
        />
      </div>
    </Document>
  )
}
