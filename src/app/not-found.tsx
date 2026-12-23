import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Pagina nu există | Roll Serv',
  description: 'Adresa este greșită sau pagina a fost mutată.',
}

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există">
        <p>Adresa este greșită sau pagina a fost mutată.</p>
      </PageHead>
      <div className="wrap block flow">
        <p>
          Pentru programări, sunați la <Tel />.
        </p>
        <a className="button" href="/">
          Prima pagină
        </a>
      </div>
    </>
  )
}
