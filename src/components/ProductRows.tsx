import Link from 'next/link'
import React from 'react'
import type { Listed } from '@/types'
import { IMAGES, lei, STOCK } from '@/utilities/format'
import { joined } from './Md'

/** One line per product: the whole line leads to the product's page. */
export const ProductRows: React.FC<{ products: Listed[]; heading?: 'h3' | 'h4' }> = ({ products, heading: H = 'h3' }) => (
  <ul className="rows">
    {products.map((p) => (
      <li key={p.href}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" decoding="async" height={300} loading="lazy" src={IMAGES + p.photo} width={300} />
        <div className="row-text">
          <H>
            <Link href={p.href} prefetch={false}>
              {joined(p.name)}
            </Link>
          </H>
          <p>{joined(p.specs.join(' · '))}</p>
          <p className="row-meta">
            <span>cod {p.code}</span>
            {p.pack && <span>{p.pack}</span>}
          </p>
        </div>
        <p className="row-price">
          <strong>{lei(p.price)}</strong>
          <span className="stock" data-stock={p.stock}>
            {STOCK[p.stock]}
          </span>
        </p>
      </li>
    ))}
  </ul>
)
