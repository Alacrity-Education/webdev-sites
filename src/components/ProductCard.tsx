'use client'

import React from 'react'
import { joined } from '@/components/Md'
import type { Product } from '@/types'
import { same, toggle, useOfferList } from '@/utilities/offerList'

export const ProductCard: React.FC<{ product: Product }> = ({ product: p }) => {
  const on = useOfferList().some((l) => same(l, p))
  return (
    <li className="product">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" decoding="async" height={200} loading="lazy" src={`/produse/${p.image}`} width={200} />
      <p className="product-name">
        <strong>{joined(p.name)}</strong>
        {p.options && <span>{p.options}</span>}
      </p>
      <button aria-pressed={on} className="add" onClick={() => toggle(p)} type="button">
        <span aria-hidden="true" className="add-mark">
          {on ? '✓' : '+'}
        </span>
        <span className="add-text">
          {on ? 'În lista mea' : 'Adaugă la ofertă'}
          <span className="sr">
            : {p.name}
            {p.options && `, ${p.options}`}
          </span>
        </span>
      </button>
    </li>
  )
}
