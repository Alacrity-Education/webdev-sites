import type { Metadata } from 'next'
import React from 'react'
import { SITE_NAME } from '@/utilities/site'
import { Shell, shellMetadata } from './Shell'

export const metadata: Metadata = {
  ...shellMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa căutată nu există pe acest site.',
}

export default function GlobalNotFound() {
  return (
    <Shell lang="ro">
      <div className="page-head">
        <div className="wrap">
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau s-a schimbat (eroarea 404).</p>
          <p className="buttons">
            <a className="button" href="/produse">Vedeți produsele</a>
            <a className="button button-line" href="/">Pagina principală</a>
            <a className="button button-line" href="/en" lang="en">English home page</a>
          </p>
        </div>
      </div>
    </Shell>
  )
}
