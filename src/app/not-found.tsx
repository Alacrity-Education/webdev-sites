import type { Metadata } from 'next'
import { Buttons } from '@/components/Md'
import { PageHead } from '@/components/PageHead'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagină negăsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <>
      <PageHead lead="Adresa nu există sau a fost schimbată." title="Pagină negăsită" />
      <div className="wrap last">
        <Buttons
          actions={[
            { label: 'Prima pagină', href: '/' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </div>
    </>
  )
}
