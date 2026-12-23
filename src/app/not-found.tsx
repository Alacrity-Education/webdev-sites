import type { Metadata } from 'next'
import { Buttons } from '@/components/Md'
import { PageHead } from '@/components/PageHead'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau s-a schimbat.',
}

export default function NotFound() {
  return (
    <>
      <PageHead lead="Adresa nu există sau s-a schimbat." title="Pagina nu a fost găsită" />
      <div className="wrap last">
        <Buttons
          actions={[
            { label: 'Vezi proiectele', href: '/proiecte' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </div>
    </>
  )
}
