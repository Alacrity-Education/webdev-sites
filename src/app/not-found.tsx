import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

export const metadata: Metadata = { title: 'Pagina nu există | Palatul Copiilor Bacău' }

export default function NotFound() {
  return (
    <div className="container negasit">
      <div>
        <h1>Aici nu e niciun cerc.</h1>
        <p className="intro">
          Pagina căutată nu există sau s-a mutat. Pornește de la lista cercurilor sau de la prima pagină.
        </p>
        <p className="actiuni">
          <Link href="/cercuri" className="buton">
            Vezi cercurile
          </Link>
          <Link href="/" className="buton buton-simplu">
            Prima pagină
          </Link>
        </p>
      </div>
      <p className="negasit-disc" aria-hidden="true">
        404
      </p>
    </div>
  )
}
