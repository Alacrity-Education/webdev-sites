import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Pagina non trovata | AVB Leather', description: 'Questo indirizzo non esiste sul sito.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina non trovata',
        lead: 'L’indirizzo non esiste o è cambiato. Usate il menu o andate a una di queste pagine.',
        actions: [
          { label: 'Pagina iniziale', href: '/' },
          { label: 'Contatti', href: '/contatti' },
        ],
      }}
    />
  )
}
