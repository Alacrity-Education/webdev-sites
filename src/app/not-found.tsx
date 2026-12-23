import type { Metadata } from 'next'
import { PageHead } from '@/components/PageHead'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Oftamedica', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <div className="lost">
      <PageHead
        actions={[
          { label: 'Lista de prețuri', href: '/produse' },
          { label: 'Contact', href: '/contact' },
        ]}
        lead="Adresa nu există sau a fost schimbată. Căutați produsul în lista de prețuri ori sunați-ne."
        title="Pagina nu a fost găsită"
      />
    </div>
  )
}
