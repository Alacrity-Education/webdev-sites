import type { Metadata } from 'next'
import { Footer } from '@/components/Footer'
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
      <Header addresses={{ ro: '/', en: '/en' }} lang="ro" />
      <main id="content">
        <section className="hero hero-plain">
          <div className="wrap">
            <div className="hero-text">
              <h1>Pagina nu a fost găsită</h1>
              <div>
                <p className="lead">Adresa nu există sau a fost schimbată.</p>
                <Buttons
                  actions={[
                    { label: 'Prima pagină', href: '/' },
                    { label: 'Catalog online', href: '/catalog-online' },
                  ]}
                  lang="ro"
                />
                <p lang="en">
                  Page not found. <a href="/en">Go to the English home page</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="ro" />
    </Document>
  )
}
