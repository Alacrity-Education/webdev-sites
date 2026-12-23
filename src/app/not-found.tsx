import type { Metadata } from 'next'
import { PageHead } from '@/components/RenderPage'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Germoil', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <PageHead
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
