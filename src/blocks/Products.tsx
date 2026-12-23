import React from 'react'
import { A, joined } from '@/components/Md'
import { ProductCard } from '@/components/ProductCard'
import { getGlobal } from '@/data/site'
import type { Catalog } from '@/types'

/** One category: its products by group, and the list of all categories beside them. */
export async function Products({ category }: { category: string }) {
  const { categories } = await getGlobal<Catalog>('catalog')
  const k = categories.find((c) => c.id === category)
  if (!k) throw new Error(`content/pages: unknown category "${category}"`)
  return (
    <section className="band band-first">
      <div className="wrap shop">
        <div className="shop-main">
          {k.groups.map((g, i) => (
            <div key={i}>
              <h2 className={g.title ? undefined : 'sr'}>{g.title ?? 'Produse'}</h2>
              <ul className="products">
                {g.items.map((p) => (
                  <ProductCard key={`${p.name}${p.options}`} product={p} />
                ))}
              </ul>
            </div>
          ))}
          {k.also.length > 0 && (
            <div className="also">
              <h2>Mai căutați ceva?</h2>
              <p>
                Pentru {k.also.map((a) => a[0]!.toLowerCase() + a.slice(1)).join('; ')}, {joined('sunați-ne')} sau{' '}
                <A href="/cere-oferta">scrieți produsul în cererea de ofertă</A>.
              </p>
            </div>
          )}
        </div>
        <nav aria-label="Toate categoriile" className="shop-side">
          <h2>Categorii</h2>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                {c.id === k.id ? (
                  <span aria-current="page">{c.title}</span>
                ) : (
                  <A href={`/produse/${c.id}`}>{c.title}</A>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
