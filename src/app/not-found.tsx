import type { Metadata } from 'next'
import React from 'react'

import { Links } from '@/bjbraila/blocks'
import { CATALOG_URL, titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <div className="page-head">
      <div className="wrap">
        <h1>Pagina nu a fost găsită</h1>
        <p className="lead">
          Adresa nu există sau a fost mutată. Dacă ați căutat o carte, încercați catalogul online.
        </p>
        <Links
          links={[
            { label: 'Pagina principală', href: '/' },
            { label: 'Catalogul online', href: CATALOG_URL },
          ]}
        />
      </div>
    </div>
  )
}
