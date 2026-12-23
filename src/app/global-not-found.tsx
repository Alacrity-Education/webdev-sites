import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa căutată nu există pe acest site.',
}

/** One 404 page for both languages. */
export default function NotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Clienți certificați', href: '/certificate' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
      <section className="band" lang="en">
        <div className="wrap">
          <p>
            Page not found. <a href="/en">Go to the English page</a>
          </p>
        </div>
      </section>
    </Shell>
  )
}
