import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Gama Travel & Events', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Turism', href: '/turism' },
          { label: 'Congrese și evenimente', href: '/p-c-o' },
          { label: 'Cadouri', href: '/cadouri' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
