import type { Metadata } from 'next'
import React from 'react'

import { Actions, Enescu } from '@/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <Enescu />
      <h1>Pagina nu a fost găsită</h1>
      <p>Adresa nu există sau a fost mutată.</p>
      <Actions
        links={[
          { label: 'Pagina principală', href: '/' },
          { label: 'Secții la sediu', href: '/sectii-la-sediu' },
          { label: 'Contact', href: '/contact' },
        ]}
      />
    </div>
  )
}
