import type { Metadata } from 'next'
import { PageHead } from '@/components/RenderPage'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | HIGITI', description: 'Adresa căutată nu există pe acest site.', openGraph: { images: [{ url: '/higiti-og.jpg', width: 1200, height: 630 }] } }

export default function NotFound() {
  return (
    <div className="lost">
      <PageHead
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori una dintre paginile de mai jos.',
          actions: [
            { label: 'Produse', href: '/produse' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </div>
  )
}
