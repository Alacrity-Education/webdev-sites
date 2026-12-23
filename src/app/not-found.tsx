import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Băcănia Nouă', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <div className="not-found">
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
    />
    </div>
  )
}
