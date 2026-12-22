import React from 'react'
import { pageMeta } from '@/site/meta'
import { PageHead } from '@/site/parts'

export const metadata = pageMeta('/', 'Pagina nu există', 'Pagina căutată nu există pe acest site.')

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>Adresa este greșită sau pagina a fost mutată.</p>
      <p className="buttons">
        <a className="btn" href="/spectacole">
          Vezi spectacolele
        </a>
        <a className="btn ghost" href="/">
          Prima pagină
        </a>
      </p>
    </PageHead>
  )
}
