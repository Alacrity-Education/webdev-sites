import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Buttons } from '@/components/Md'
import { Document } from '@/site/Document'
import { baseMetadata } from '@/site/routes'
import { SITE_NAME } from '@/site/strings'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Header lang="ro" />
      <main id="content">
        <section className="head">
          <div className="wrap">
            <h1>Pagina nu a fost găsită</h1>
            <p className="lead">Adresa nu există sau a fost schimbată.</p>
            <p className="lead" lang="en">
              This page does not exist or has moved.
            </p>
            <Buttons
              actions={[
                { label: 'Pagina de început', href: '/' },
                { label: 'English home page', href: '/en' },
              ]}
            />
          </div>
        </section>
      </main>
    </Document>
  )
}
