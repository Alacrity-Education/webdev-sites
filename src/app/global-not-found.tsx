import type { Metadata } from 'next'
import React from 'react'
import { Shell } from '@/components/Shell'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Page not found | ${SITE_NAME}`,
  description: 'The address does not exist or has changed.',
}

/** One file for every wrong address, so it speaks both languages. */
export default function NotFound() {
  return (
    <Shell lang="en">
      <section className="page-head">
        <div className="wrap">
          <h1>Page not found</h1>
          <p className="lead">The address does not exist or has changed.</p>
          <p className="lead" lang="ro">
            Pagina nu a fost găsită. Adresa nu există sau a fost schimbată.
          </p>
          <p className="actions">
            <a className="btn" href="/">
              Home page
            </a>
            <a className="btn btn-line" href="/ro" lang="ro">
              Prima pagină
            </a>
          </p>
        </div>
      </section>
    </Shell>
  )
}
