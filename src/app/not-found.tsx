import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | MecFIL', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Prelucrări mecanice', href: '/prelucrari-mecanice' },
          { label: 'Acoperiri galvanice', href: '/acoperiri-galvanice' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
