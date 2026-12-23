import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Delta Fish', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Puiet de pește de vânzare', href: '/puiet-de-peste-de-vanzare' },
          { label: 'Despre proiect', href: '/despre-proiect' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
