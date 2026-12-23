import type { Metadata } from 'next'
import React from 'react'

import { A } from '@/components/Md'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu există | ${SITE_NAME}`,
  openGraph: { title: `Pagina nu există | ${SITE_NAME}`, images: ['/og.jpg'] },
}

export default function NotFound() {
  return (
    <div className="page-head">
      <div className="wrap">
        <h1>Pagina nu există</h1>
        <p className="lead">Adresa este greșită sau pagina a fost mutată.</p>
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
