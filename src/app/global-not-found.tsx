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
      <Header addresses={{ ro: '/', en: '/en', fr: '/fr' }} lang="ro" />
      <main id="content">
        <section className="hero wrap">
          <div className="hero-text">
            <h1>Pagina nu a fost găsită</h1>
            <p className="lead">Adresa nu există sau a fost schimbată.</p>
            <Buttons
              actions={[
                { label: 'Prima pagină', href: '/' },
                { label: 'Contact', href: '/contact' },
              ]}
              lang="ro"
            />
            <p lang="en">
              Page not found. <a href="/en">Go to the English home page</a>
            </p>
            <p lang="fr">
              Page introuvable. <a href="/fr">Aller à la page d’accueil en français</a>
            </p>
          </div>
        </section>
      </main>
      <Footer lang="ro" />
    </Document>
  )
}
