import type { Metadata } from 'next'
import React from 'react'
import { A, Edelweiss } from '@/car/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <header className="page-head">
      <div className="wrap">
        <div>
          <Edelweiss />
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">
            Adresa nu există sau a fost mutată. Dacă ați căutat un articol mai vechi, îl găsiți în
            arhivă.
          </p>
          <p className="actions">
            <A className="btn" href="/">
              Pagina principală
            </A>
            <A className="btn btn-line" href="/arhiva">
              Arhiva articolelor
            </A>
          </p>
        </div>
      </div>
    </header>
  )
}
