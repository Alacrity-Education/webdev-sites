import React from 'react'
import { getGlobal } from '@/data/site'
import type { Hero as HeroData, Product } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Cell } from './Scene'

/** Top of a page. The front page shows the guarded site, with a link to each product group under its part. */
export async function Hero({ hero }: { hero: HeroData }) {
  const products = hero.scene ? (await getGlobal<{ items: Product[] }>('products')).items : []
  return (
    <section className={hero.scene ? 'hero hero-home' : 'hero'}>
      <div className="wrap">
        <h1>{joined(hero.title)}</h1>
        <div className="hero-side">
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {hero.scene && (
        <nav aria-label="Product groups" className="scene">
          <ul className="wrap">
            {products.map((p, i) => (
              <li key={p.id}>
                <Cell art={p.art} edge={i === 0 ? 'left' : i === products.length - 1 ? 'right' : undefined} />
                <A href={`/products#${p.id}`}>{p.title}</A>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  )
}
