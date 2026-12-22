import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Buttons } from '@/components/Md'
import { Document, siteMetadata } from '@/site/document'
import { SITE_NAME } from '@/site/strings'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Header lang="ro" other="/en" />
      <main id="content">
        <section className="page-head">
          <div className="wrap">
            <h1>Pagina nu a fost găsită</h1>
            <p className="lead">Adresa nu există sau a fost schimbată.</p>
            <Buttons
              actions={[
                { label: 'Pagina de început', href: '/' },
                { label: 'Contact', href: '/contact' },
              ]}
              lang="ro"
            />
            <p className="lead" lang="en">
              Page not found. <a href="/en">Go to the English home page</a>
            </p>
          </div>
        </section>
      </main>
    </Document>
  )
}
