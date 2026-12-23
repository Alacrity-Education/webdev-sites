import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { ProductGroups } from '@/types'

/** The catalogue: four groups, each with a photo beside its name and its products under it. */
export const Products: React.FC = async () => {
  const { groups } = await getGlobal<ProductGroups>('products')
  return groups.map((g) => (
    <section className="band product-group" id={g.id} key={g.id}>
      <div className="wrap product-grid">
        <div className="product-head">
          <h2>{joined(g.title)}</h2>
          <Picture media={g.image} />
        </div>
        <div className="products">
          {g.items.map((p) => (
            <article id={p.id} key={p.id}>
              <h3>{joined(p.name)}</h3>
              <Paragraphs text={p.text} />
              {p.list && (
                <ul className="bullets">
                  {p.list.map((l) => (
                    <li key={l}>{joined(l)}</li>
                  ))}
                </ul>
              )}
              {p.specs && (
                <dl className="specs">
                  {p.specs.map(([k, v]) => (
                    <div key={k}>
                      <dt>{joined(k)}</dt>
                      <dd>{joined(v)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  ))
}
