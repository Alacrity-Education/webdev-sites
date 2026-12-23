import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: `Pagina nu a fost găsită | ${SITE_NAME}`, description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Porți din fier forjat', href: '/porti-din-fier-forjat' },
          { label: 'Elemente din fier forjat', href: '/elemente-din-fier-forjat' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
