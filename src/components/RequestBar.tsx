'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { count } from './price'
import { useRequest } from './request'

/** At the bottom of the screen while a request holds something. The request page shows the list itself. */
export const RequestBar: React.FC = () => {
  const n = useRequest().length
  if (usePathname()?.startsWith('/comanda') || !n) return null
  return (
    <aside aria-label="Cererea dumneavoastră" className="request-bar">
      <p>{count(n, 'Un produs în cerere', 'produse în cerere')}</p>
      <Link className="btn" href="/comanda">
        Vedeți cererea
      </Link>
    </aside>
  )
}
