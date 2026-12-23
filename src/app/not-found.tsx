import type { Metadata } from 'next'
import { Buttons } from '@/components/Md'
import { PageHead } from '@/components/PageHead'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu există | ${SITE_NAME}`,
  description: 'Adresa nu există sau s-a schimbat.',
}

export default function NotFound() {
  return (
    <>
      <PageHead lead="Adresa nu există sau s-a schimbat." title="Pagina nu există" />
      <div className="wrap last">
        <Buttons
          actions={[
            { label: 'Vedeți lucrările', href: '/lucrari' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </div>
    </>
  )
}
