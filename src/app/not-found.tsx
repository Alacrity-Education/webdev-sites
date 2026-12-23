import type { Metadata } from 'next'
import { PageHead } from '@/components/Parts'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Control Star Automation', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <div className="lost">
      <PageHead
        actions={[
          { label: 'Produse', href: '/produse' },
          { label: 'Contact', href: '/contact' },
        ]}
        lead="Adresa nu există sau a fost schimbată. Căutați modelul în lista de produse."
        title="Pagina nu a fost găsită"
      />
    </div>
  )
}
