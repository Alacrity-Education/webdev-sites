import React from 'react'
import type { Price } from '@/types'

export const PriceRows: React.FC<{ items: Price[] }> = ({ items }) => (
  <ul className="price-rows">
    {items.map((p) => (
      <li key={p.name}>
        <span>
          {p.name}
          {p.note && <small>{p.note}</small>}
        </span>
        <span className="price">{p.price}</span>
      </li>
    ))}
  </ul>
)
