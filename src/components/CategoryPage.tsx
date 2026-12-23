import React from 'react'
import { Offer } from '@/blocks/Offer'
import { getCategories, GROUP_PAGE, hrefOf, itemsOf } from '@/data/site'
import type { Category } from '@/types'
import { Hero } from './Hero'
import { Items } from './Items'
import { A } from './Md'

const BACK = { elemente: 'Elemente din fier forjat', ridicare: 'Echipamente de ridicare', automatizari: 'Automatizări' }

const ASK = {
  elemente: 'Spuneți-ne codul articolului și cantitatea.',
  ridicare: 'Spuneți-ne articolul, sarcina și lungimea de care aveți nevoie.',
  automatizari: 'Spuneți-ne modelul.',
}

/** One category of the catalogue: its articles, then the other categories of the group. */
export async function CategoryPage({ category: c }: { category: Category }) {
  const all = await getCategories(c.group)
  const priced = itemsOf(c).some((i) => i.price)
  const page = `/${GROUP_PAGE[c.group as keyof typeof GROUP_PAGE]}`
  const sized = c.group === 'elemente' && itemsOf(c).some((i) => i.size)
  return (
    <>
      <Hero hero={{ title: c.title, lead: c.lead, back: { label: BACK[c.group], href: page } }} />
      <section className="band">
        <div className="wrap stack">
          <p className="notice">
            {priced ? (
              <>
                <strong>Prețuri de catalog, de confirmat telefonic înainte de comandă.</strong> Prețurile sunt în RON.
              </>
            ) : (
              <strong>Prețul și disponibilitatea se comunică la telefon.</strong>
            )}
            {sized && ' Dimensiunile: h x l x a.'}
          </p>
          {c.parts.map((p) => (
            <div className="part" key={p.title ?? ''}>
              {p.title && <h2>{p.title}</h2>}
              <Items items={p.items} priced={priced} tint={c.group === 'ridicare'} />
            </div>
          ))}
        </div>
      </section>
      <Offer text={`${ASK[c.group]} Produsele pot fi livrate la domiciliu sau rezervate.`} title="Comandați la telefon" />
      <nav aria-labelledby="alte" className="band">
        <div className="wrap stack">
          <h2 id="alte">Celelalte categorii</h2>
          <ul className="names">
            {all
              .filter((o) => o.slug !== c.slug)
              .map((o) => (
                <li key={o.slug}>
                  <A href={hrefOf(o)}>{o.title}</A>
                </li>
              ))}
          </ul>
        </div>
      </nav>
    </>
  )
}
