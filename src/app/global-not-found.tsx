import type { Metadata } from 'next'
import Link from 'next/link'
import { Document } from '@/components/Document'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = { ...baseMetadata, title: `Pagina nu există | ${SITE_NAME}`, description: 'Adresa nu există sau s-a schimbat.' }

const TEXTS = [
  { lang: 'en', title: 'Page not found', label: 'Home page', href: '/en' },
  { lang: 'it', title: 'Pagina non trovata', label: 'Pagina iniziale', href: '/it' },
]

/** One page for the three languages: the server cannot tell which one the visitor was reading. */
export default function NotFound() {
  return (
    <Document lang="ro">
      <div className="page-head">
        <div className="wrap">
          <h1>Pagina nu există</h1>
          <p className="lead">Adresa nu există sau s-a schimbat.</p>
          <p className="actions">
            <Link className="btn" href="/">
              Prima pagină
            </Link>
          </p>
        </div>
      </div>
      <div className="wrap section">
        {TEXTS.map((t) => (
          <p key={t.lang} lang={t.lang}>
            {t.title}: <Link href={t.href}>{t.label}</Link>
          </p>
        ))}
      </div>
    </Document>
  )
}
