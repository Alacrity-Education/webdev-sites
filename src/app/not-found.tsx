import type { Metadata } from 'next'
import React from 'react'
import { Page } from '@/components/Bits'

export const metadata: Metadata = { title: { absolute: 'Pagina nu există | M&V Auto' } }

export default function NotFound() {
  return (
    <Page lead="Adresa este greșită sau pagina a fost mutată." title="Pagina nu există">
      <p>
        <a className="button" href="/">
          Prima pagină
        </a>
      </p>
    </Page>
  )
}
