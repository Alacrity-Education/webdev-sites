import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | Primalact',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
          actions: [
            { label: 'Produse', href: '/produse' },
            { label: 'Contact', href: '/contact' },
            { label: 'Prima pagină', href: '/' },
          ],
        }}
        lang="ro"
      />
      <p className="wrap note" lang="en">
        This page does not exist. <a href="/en">Go to the English home page</a>
      </p>
      <div className="gap" />
    </Shell>
  )
}
