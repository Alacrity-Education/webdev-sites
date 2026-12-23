'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { useRequest } from './request'

/** At the bottom of the screen while a request holds something. The contact page shows the request itself. */
export const RequestBar: React.FC = () => {
  const n = useRequest().length
  if (!n || usePathname()?.startsWith('/contact')) return null
  return (
    <aside aria-label="Cererea dumneavoastră" className="request-bar">
      <p>{n === 1 ? 'Un produs în cerere' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} produse în cerere`}</p>
      <Link className="btn" href="/contact#cerere">
        Vedeți cererea
      </Link>
    </aside>
  )
}
