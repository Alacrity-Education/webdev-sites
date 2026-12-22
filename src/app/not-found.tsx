import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

export const metadata: Metadata = {
  title: 'Pagina nu există | Palatul Copiilor Satu Mare',
  description: 'Pagina căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <div className="container antet">
      <h1>Pagina nu există</h1>
      <p className="intro">Poate s-a mutat sau adresa e scrisă greșit. Pornește de la lista cercurilor sau de la prima pagină.</p>
      <p className="actiuni">
        <Link href="/cercuri" className="buton">
          Vezi cercurile
        </Link>
        <Link href="/" className="buton buton-simplu">
          Prima pagină
        </Link>
      </p>
    </div>
  )
}
