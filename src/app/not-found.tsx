import type { Metadata } from 'next'
import React from 'react'
import { Head, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există' }

export default function NotFound() {
  return (
    <>
      <Head title="Pagina nu există" />
      <div className="wrap block flow">
        <p>Adresa este greșită sau pagina a fost mutată. Ne găsiți la telefon.</p>
        <div className="buttons">
          <Tel className="button">Sunați: </Tel>
          <a className="button plain" href="/">
            Prima pagină
          </a>
        </div>
      </div>
    </>
  )
}
