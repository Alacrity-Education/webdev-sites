import React from 'react'
import { LabelTile } from '@/components/LabelTile'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Price } from '@/components/Price'
import { getCatalog, productHref } from '@/data/catalog'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Chosen packs, by their number in the shop. With `shop` the card opens the shop, otherwise our page. */
export async function Picks({ sizes, shop: toShop, actions, ...section }: SectionProps & { sizes: number[]; shop?: boolean; actions?: Action[] }) {
  const { products, shop } = await getCatalog()
  return (
    <Section {...section}>
      <ul className="picks">
        {sizes.map((id) => {
          const p = products.find((x) => x.sizes.some((s) => s.id === id))
          if (!p) throw new Error(`catalog.json: no pack ${id}`)
          const s = p.sizes.find((x) => x.id === id)!
          const image = s.image ?? p.image
          return (
            <li key={id}>
              <a className="pick" href={toShop ? `${shop}${id}` : productHref(p)}>
                <span className={`shot${image ? '' : ' shot-none'}`}>
                  {image ? <Picture media={image} sizes="18rem" /> : <LabelTile colour={p.colour} name={p.name} />}
                </span>
                <span className="pick-text">
                  <strong className="pick-name">{joined(p.name)}</strong>
                  <span className="qty">{s.qty.replace(' ', ' ')}</span>
                  <Price size={s} />
                  {toShop && (
                    <span className="order">
                      Comandă<span className="sr"> (în magazinul online, pe alt site)</span>
                      <span aria-hidden="true" className="ext">{'\u2060\u00a0↗'}</span>
                    </span>
                  )}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
