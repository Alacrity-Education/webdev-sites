import type { Metadata } from 'next'

import { PageHead } from '@/components/PageHead'
import { Links } from '@/components/Text'
import { SITE_NAME } from '@/lib/meta'

export const metadata: Metadata = {
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost mutată.',
}

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu a fost găsită" lead="Adresa nu există sau a fost mutată. Încearcă una dintre paginile de mai jos." />
      <div className="block"><div className="wrap">
        <Links
          links={[
            { label: 'Pagina principală', href: '/' },
            { label: 'Cum te înscrii', href: '/servicii#inscriere' },
            { label: 'Activități', href: '/activitati' },
            { label: 'Orar și contact', href: '/contact' },
          ]}
        />
      </div></div>
    </>
  )
}
