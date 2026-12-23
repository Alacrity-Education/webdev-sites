import type { Metadata } from 'next'
import { PageHead } from '@/components/RenderPage'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Tera Impex', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <div className="lost">
      <PageHead
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori una dintre paginile de mai jos.',
          actions: [
            { label: 'Materiale didactice', href: '/materiale-didactice' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </div>
  )
}
