import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | Readymix Agregate',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Shell locale="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Produse', href: '/produse' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
        locale="ro"
      />
    </Shell>
  )
}
