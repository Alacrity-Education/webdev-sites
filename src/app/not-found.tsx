import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pagina nu există | Complexul Muzeal Bistrița-Năsăud',
}

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <h1>Pagina aceasta nu există</h1>
      <p className="lead">Adresa este greșită sau pagina a fost mutată.</p>
      <p className="actions">
        <Link className="btn" href="/muzee">
          Vezi toate muzeele
        </Link>
        <Link className="btn btn-line" href="/vizita">
          Program de vizitare
        </Link>
      </p>
    </div>
  )
}
