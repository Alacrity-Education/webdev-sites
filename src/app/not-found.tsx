import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu există | ${SITE_NAME}`,
  description: 'Pagina căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <div className="wrap page-head notfound">
      <h1>Pagina aceasta nu există</h1>
      <p className="lead">Adresa este greșită sau pagina a fost mutată.</p>
      <p className="actions">
        <Link className="btn" href="/">
          Prima pagină
        </Link>
        <Link className="btn btn-line" href="/program-si-tarife">
          Program și tarife
        </Link>
      </p>
    </div>
  )
}
