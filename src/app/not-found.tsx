import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | SOPREX INTERNATIONAL', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Produsele noastre', href: '/produsele-noastre' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
