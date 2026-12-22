import type { Metadata } from 'next'
import React from 'react'

import { PageHead } from '@/blocks/Site'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu există'),
  description: 'Pagina căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <PageHead
      title="Pagina nu există"
      lead="Adresa este greșită sau pagina a fost mutată. Pornește de la secțiile liceului sau de la prima pagină."
      links={[
        { label: 'Vezi secțiile', href: '/sectii' },
        { label: 'Prima pagină', href: '/' },
      ]}
    />
  )
}
