import React from 'react'
import { A } from '@/components/Md'
import { ProductGrid } from '@/components/ProductGrid'
import type { Product } from '@/types'

type Group = { id: string; title: string; subs?: string[]; items?: Product[]; href?: string; link?: string }

/** Every category in one row: its name and parts on the left, its products on the right. */
export const Groups: React.FC<{ items: Group[] }> = ({ items }) => (
  <div className="wrap groups">
    {items.map((g) => (
      <section className="group" id={g.id} key={g.id}>
        <div>
          <h2>{g.title}</h2>
          {g.href && (
            <p>
              <A href={g.href}>{g.link}</A>
            </p>
          )}
        </div>
        <div>
          {g.subs && (
            <ul className="subs">
              {g.subs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}
          {g.items && <ProductGrid items={g.items} />}
        </div>
      </section>
    ))}
  </div>
)
