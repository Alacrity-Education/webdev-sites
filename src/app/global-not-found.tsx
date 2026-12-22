import type { Metadata } from 'next'
import React from 'react'
import { Shell } from '@/components/Shell'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

/** One file for every wrong address, so it speaks all three languages. */
export default function NotFound() {
  return (
    <Shell lang="ro">
      <section className="page-head">
        <div className="wrap stack">
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau a fost schimbată.</p>
          <p lang="hu">Az oldal nem található. A cím nem létezik vagy megváltozott.</p>
          <p lang="en">Page not found. The address does not exist or has changed.</p>
          <p className="actions">
            <a className="btn" href="/">
              Prima pagină
            </a>
            <a className="btn btn-line" href="/hu" lang="hu">
              Kezdőlap
            </a>
            <a className="btn btn-line" href="/en" lang="en">
              Home
            </a>
          </p>
        </div>
      </section>
    </Shell>
  )
}
