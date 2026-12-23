import type { Metadata } from 'next'
import { PageHead } from '@/components/PageHead'
import { Buttons } from '@/components/Md'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title: `Pagina nu a fost găsită | ${SITE_NAME}`, images: ['/og-roof-architecture.png'] },
}

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu a fost găsită" lead="Adresa nu există sau a fost schimbată." />
      <div className="wrap last">
        <Buttons
          actions={[
            { label: 'Vedeți proiectele', href: '/proiecte' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </div>
    </>
  )
}
