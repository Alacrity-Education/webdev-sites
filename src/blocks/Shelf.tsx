import React from 'react'
import { LabelTile, Mark } from '@/components/LabelTile'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Sizes } from '@/components/Sizes'
import { getCatalog } from '@/data/catalog'

/** Every product of one category, with its packs and prices. Long shelves start with a list of plants. */
export async function Shelf({ category, title }: { category: string; title: string }) {
  const { products, plants, shop } = await getCatalog()
  const order = plants.map((p) => p.id)
  const items = products.filter((p) => p.category === category)
  if (!items.length) throw new Error(`catalog.json: no products in "${category}"`)
  if (items.every((p) => p.plant)) items.sort((a, b) => order.indexOf(a.plant!) - order.indexOf(b.plant!))
  const name = (id?: string) => plants.find((p) => p.id === id)?.name
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="sr">{title}</h2>
        {items.length > 9 && (
          <nav aria-label="Alegeți planta" className="jump">
            <ul>
              {items.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>
                    <Mark colour={p.colour} />
                    {name(p.plant)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <ul className="shelf">
          {items.map((p) => (
            <li className="product" id={p.id} key={p.id}>
              <div className={`shot${p.image ? '' : ' shot-none'}`}>
                {p.image ? <Picture media={p.image} sizes="16rem" /> : <LabelTile colour={p.colour} name={p.name} />}
              </div>
              <div className="product-text">
                <h3>{joined(p.name)}</h3>
                {p.text && <p>{joined(p.text)}</p>}
                {p.warning && (
                  <p className="warning">
                    <strong>Atenție:</strong> {joined(p.warning)}
                  </p>
                )}
              </div>
              <Sizes product={p} shop={shop} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
