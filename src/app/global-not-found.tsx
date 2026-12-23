import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata, SITE_NAMES } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAMES.ro}`,
  description: 'Adresa nu există pe acest site.',
}

/** One 404 page for both languages. */
export default function NotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată.',
          actions: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
        lang="ro"
      />
      <section className="band" lang="de">
        <div className="wrap stack">
          <h2>Seite nicht gefunden</h2>
          <p>
            Diese Adresse gibt es nicht oder sie hat sich geändert. <a href="/de">Zur deutschen Startseite</a>
          </p>
        </div>
      </section>
    </Shell>
  )
}
