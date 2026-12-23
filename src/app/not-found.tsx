import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | Pergole Aluminiu',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pergole', href: '/pergole-aluminiu' },
          { label: 'Copertine', href: '/copertine-aluminiu' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
