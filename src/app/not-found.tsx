import type { Metadata } from 'next'
import React from 'react'

import { InnerPage } from '@/components/InnerPage'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | GAL Terasa Brăilei', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <InnerPage path="/404" title="Pagina nu a fost găsită" lead="Adresa nu există sau s-a schimbat.">
      <ul className="linklist">
        <li>
          <a href="/">Pagina principală</a>
        </li>
        <li>
          <a href="/calendar-apeluri">Calendar apeluri</a>
        </li>
        <li>
          <a href="/finantari">Finanțări</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </InnerPage>
  )
}
