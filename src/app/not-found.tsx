import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | LUSOR', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <div className="wrap page-head lost">
      <h1>Pagina nu a fost găsită</h1>
      <p className="lead">Adresa nu există sau a fost schimbată. Folosiți meniul sau una dintre paginile de mai jos.</p>
      <p className="actions">
        <a className="btn" href="/">
          Prima pagină
        </a>
        <a className="btn btn-line" href="/contact">
          Contact
        </a>
      </p>
    </div>
  )
}
