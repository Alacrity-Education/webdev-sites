'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { useOrder } from './order'

/** At the bottom of the screen while an order holds something. The order page shows the order itself. */
export const OrderBar: React.FC = () => {
  const n = useOrder().length
  const path = usePathname()
  if (!n || path?.startsWith('/cum-comand')) return null
  return (
    <aside aria-label="Comanda dumneavoastră" className="order-bar">
      <p>{n === 1 ? 'Un produs în comandă' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} produse în comandă`}</p>
      <Link className="btn" href="/cum-comand#comanda">
        Vedeți comanda
      </Link>
    </aside>
  )
}
