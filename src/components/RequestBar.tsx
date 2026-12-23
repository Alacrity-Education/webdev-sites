'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { products, useRequest } from './request'

/** At the bottom of the screen while the request holds something. The request page shows the list itself. */
export const RequestBar: React.FC = () => {
  const n = useRequest().length
  const path = usePathname()
  if (!n || path?.startsWith('/cerere-oferta')) return null
  return (
    <aside aria-label="Cererea dumneavoastră" className="request-bar">
      <p aria-live="polite">{products(n)} în cerere</p>
      <Link className="btn" href="/cerere-oferta">
        Vedeți cererea
      </Link>
    </aside>
  )
}
