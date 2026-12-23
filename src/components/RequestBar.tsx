'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { useRequest } from './request'

/** At the bottom of the screen while the order list holds something. The order page shows the list itself. */
export const RequestBar: React.FC = () => {
  const n = useRequest().length
  if (!n || usePathname()?.startsWith('/comenzi')) return null
  return (
    <aside aria-label="Lista de comandă" className="request-bar">
      <p>{n === 1 ? 'Un produs în listă' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} produse în listă`}</p>
      <Link className="btn" href="/comenzi#lista">
        Vedeți lista
      </Link>
    </aside>
  )
}
