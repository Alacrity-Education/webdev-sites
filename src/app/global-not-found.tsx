import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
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
            { label: 'Pagina de început', href: '/' },
            { label: 'Produse', href: '/produse' },
            { label: 'Contact', href: '/contact' },
            { label: 'Magyar nyelvű főoldal', href: '/hu' },
          ],
        }}
        lang="ro"
      />
    </Shell>
  )
}
