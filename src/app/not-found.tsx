import type { Metadata } from 'next'
import { PageHead } from '@/components/RenderPage'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | QUID T', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <div className="lost">
      <PageHead
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori una dintre paginile de mai jos.',
          actions: [
            { label: 'Căutați în produse', href: '/produse' },
            { label: 'Curele speciale', href: '/curele-speciale' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </div>
  )
}
