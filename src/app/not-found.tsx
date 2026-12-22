import type { Metadata } from 'next'
import React from 'react'
import { A } from '@/bjt/ui'
import { CATALOG_URL, titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <p className="notfound-code">404</p>
      <h1>Pagina aceasta nu este la raft</h1>
      <p>Adresa nu există sau a fost mutată. Dacă ați căutat o carte, încercați catalogul online.</p>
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
