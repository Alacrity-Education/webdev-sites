import React from 'react'
import type { Product } from '@/data/catalog'
import { Price } from './Price'

/** One row per pack: size, price and the link to that pack in the firm's own shop. */
export const Sizes: React.FC<{ product: Product; shop: string; label?: string }> = ({ product, shop, label }) => (
  <ul className="sizes">
    {product.sizes.map((s) => {
      const what = `${label ?? product.name}, ${s.qty.replace(' ', ' ')}`
      return (
        <li key={s.id}>
          <span className="qty">{s.qty.replace(' ', ' ')}</span>
          <Price size={s} />
          {s.out ? (
            <span className="out">Indisponibil momentan</span>
          ) : (
            <a className="order" href={`${shop}${s.id}`}>
              Comandă<span className="sr">: {what} (în magazinul online, pe alt site)</span>
              <span aria-hidden="true" className="ext">{'⁠ ↗'}</span>
            </a>
          )}
        </li>
      )
    })}
  </ul>
)
