import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Sizes } from '@/components/Sizes'
import { getCatalog } from '@/data/catalog'

/** The creams: the same product in several scents, so a short list instead of cards. */
export async function Scents({ title, intro }: { title: string; intro?: string[] }) {
  const { products, shop } = await getCatalog()
  return (
    <section className="band">
      <div className="wrap stack">
        <div className="section-head">
          <h2>{title}</h2>
          <Paragraphs text={intro} />
        </div>
        <ul className="scents">
          {products
            .filter((p) => p.category === 'creme')
            .map((p) => (
              <li id={p.id} key={p.id}>
                <h3>{p.name}</h3>
                <Sizes label={`Cremă hidratantă ${p.name}`} product={p} shop={shop} />
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
