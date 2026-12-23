import type { Metadata } from 'next'
import React from 'react'
import { PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: { absolute: 'Pagina nu există | MCC AutoGlass' } }

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>Adresa este greșită sau pagina a fost mutată.</p>
      <p>
        <a className="button" href="/">
          Prima pagină
        </a>
      </p>
    </PageHead>
  )
}
