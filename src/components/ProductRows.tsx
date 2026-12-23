import Link from 'next/link'
import React from 'react'
import type { Product } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'
import { RequestButton } from './RequestButton'

/** Products under each other, so that the same figure stands in the same column. */
export const ProductRows: React.FC<{ group: string; products: Product[] }> = ({ group, products }) => (
  <ul className="rows">
    {products.map((p) => (
      <li key={p.slug}>
        <Picture decorative media={p.image} />
        <h3>
          <Link href={`/catalog/${group}/${p.slug}`}>{joined(p.title)}</Link>
        </h3>
        <dl>
          {p.key.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{joined(v)}</dd>
            </div>
          ))}
        </dl>
        {p.sizes ? (
          <Link className="pick" href={`/catalog/${group}/${p.slug}`}>
            Alege dimensiuni<span className="sr">: {p.title}</span>
          </Link>
        ) : (
          <RequestButton item={p.title} />
        )}
      </li>
    ))}
  </ul>
)
