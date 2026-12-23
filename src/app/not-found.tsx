import type { Metadata } from 'next'
import { PageHead } from '@/components/RenderPage'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Smarbox Prod', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <PageHead
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Ambalaje carton', href: '/ambalaje-carton' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
