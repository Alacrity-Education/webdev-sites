import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există pe acest site.',
}

/** One 404 page for the three languages. */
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
      <section className="band">
        <div className="wrap stack">
          <p lang="en">
            This address does not exist. <a href="/en">Go to the English home page</a>
          </p>
          <p lang="de">
            Diese Adresse gibt es nicht. <a href="/de">Zur deutschen Startseite</a>
          </p>
        </div>
      </section>
    </Shell>
  )
}
