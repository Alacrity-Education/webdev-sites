import type { Metadata } from 'next'
import React from 'react'
import { A } from '@/bjg/ui'
import { CATALOG_URL, titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <h1>Pagina nu a fost găsită</h1>
      <p>Adresa nu există sau s-a schimbat. Dacă ați căutat o carte, încercați catalogul online.</p>
      <p className="actions">
        <A className="btn" href="/">
          Pagina principală
        </A>
        <A className="btn btn-line" href={CATALOG_URL}>
          Catalog online
        </A>
      </p>
    </div>
  )
}
