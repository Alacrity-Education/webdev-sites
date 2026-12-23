import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | BioFresh Banat', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Folosește meniul ori mergi la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Produse', href: '/produse' },
          { label: 'Cum livrăm', href: '/cum-livram' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
