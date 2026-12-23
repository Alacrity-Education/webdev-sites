import Link from 'next/link'
import React from 'react'
import { getProducts, mainPrice, pathOf } from '@/data/site'
import type { Group } from '@/types'
import { joined } from './Md'

/** One line per test or book: name, what it is, price with VAT. */
export const ProductList: React.FC<{ group: Group; level?: 2 | 3 }> = async ({ group, level = 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  const items = await Promise.all((await getProducts(group)).map(async (p) => ({ p, price: (await mainPrice(p)).price[2] })))
  return (
    <ul className="products">
      {items.map(({ p, price }) => (
        <li key={p.id}>
          <Link href={`/${pathOf(p)}`}>
            <H>{joined(p.title)}</H>
            <p>{joined(p.line)}</p>
            <p className="price">
              {price} lei<span className="sr"> cu TVA</span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
