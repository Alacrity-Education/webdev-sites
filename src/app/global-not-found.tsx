import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { getUi } from '@/data/site'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | Wegland Alpin',
  description: 'Adresa căutată nu există pe acest site.',
}

export default async function NotFound() {
  return (
    <Shell lang="ro" pageKey="home">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
          actions: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Traverse de grădină', href: '/traverse-de-gradina' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
        ui={await getUi('ro')}
      />
    </Shell>
  )
}
