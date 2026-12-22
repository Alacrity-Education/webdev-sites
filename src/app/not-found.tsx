import type { Metadata } from 'next'
import React from 'react'

import { A } from '@/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <div className="wrap page-head">
      <h1>Pagina nu a fost găsită</h1>
      <p className="lead">Adresa nu există sau a fost mutată.</p>
      <p className="actions">
        <A className="btn" href="/">
          Pagina principală
        </A>
        <A className="btn btn-line" href="/evenimente">
          Evenimente OCM-SCM
        </A>
      </p>
    </div>
  )
}
