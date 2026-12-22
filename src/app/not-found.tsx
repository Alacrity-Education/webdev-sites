import type { Metadata } from 'next'
import React from 'react'
import { Links } from '@/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <h1>Pagina nu a fost găsită</h1>
      <p>Adresa nu există sau a fost mutată. Puteți reveni la prima pagină sau asculta înregistrările.</p>
      <Links
        links={[
          { label: 'Prima pagină', href: '/' },
          { label: 'Discografie', href: '/discografie' },
        ]}
      />
    </div>
  )
}
