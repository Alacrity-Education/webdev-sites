import type { Metadata } from 'next'

import { PageHead } from '@/components/PageHead'
import { Links } from '@/components/Text'
import { getMedia } from '@/data'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Biblioteca Județeană Teleorman' }

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina asta nu e pe raft" lead="Adresa nu există sau a fost mutată. Încearcă una dintre paginile de mai jos." image={getMedia(13)} />
      <div className="wrap not-found">
        <Links
          links={[
            { label: 'Pagina principală', href: '/' },
            { label: 'Catalogul de cărți', href: '/catalog' },
            { label: 'Evenimente', href: '/evenimente' },
            { label: 'Contact și program', href: '/contact' },
          ]}
        />
      </div>
    </>
  )
}
