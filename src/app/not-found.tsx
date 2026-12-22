import type { Metadata } from 'next'
import React from 'react'
import { A } from '@/heniu/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa nu există pe acest site.',
}

export default function NotFound() {
  return (
    <div className="page-head">
      <div className="wrap">
        <h1>Pagina nu a fost găsită</h1>
        <p className="lead">Adresa nu există sau a fost mutată. Porniți din nou de la prima pagină.</p>
        <p className="actions">
          <A className="btn" href="/">
            Prima pagină
          </A>
          <A className="btn btn-line" href="/contact">
            Contact
          </A>
        </p>
      </div>
    </div>
  )
}
