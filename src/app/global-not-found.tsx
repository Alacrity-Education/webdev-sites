import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Page not found | CompuGraFix',
  description: 'This address does not exist on this site. Adresa nu există pe acest site.',
}

/** One 404 page for both languages: English first, like the front page, then Romanian. */
export default function NotFound() {
  return (
    <Shell lang="en">
      <Hero
        hero={{
          title: 'Page not found',
          lead: 'This address does not exist or has changed. Use the menu or go to one of these pages.',
          actions: [
            { label: 'Homepage', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
      <section className="band" lang="ro">
        <div className="wrap">
          <h2>Pagina nu a fost găsită</h2>
          <p>Adresa nu există sau a fost schimbată.</p>
          <p className="actions">
            <a className="btn btn-line" href="/ro">Prima pagină</a>
            <a className="btn btn-line" href="/ro/servicii">Servicii</a>
            <a className="btn btn-line" href="/ro/contact">Contact</a>
          </p>
        </div>
      </section>
    </Shell>
  )
}
