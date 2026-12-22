import React from 'react'
import { A, Buttons } from '@/components/Md'
import { Packshot } from '@/components/Picture'
import { getProducts, productHref } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** All products in the order of the company's list. Those without a photo share one tile, at the place of the first. */
export async function Shelf({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const { lang } = section
  const products = await getProducts()
  const bare = products.filter((p) => !p.variants[0]!.images)
  return (
    <Section {...section}>
      <ul className="shelf">
        {products
          .filter((p) => p === bare[0] || !bare.includes(p))
          .map((p) =>
            p === bare[0] ? (
              <li className="tile tile-list" key={p.id}>
                {bare.map((b) => (
                  <A href={productHref(b, lang)} key={b.id} lang={lang}>
                    {b.short[lang]}
                  </A>
                ))}
              </li>
            ) : (
              <li key={p.id}>
                <A className="tile" href={productHref(p, lang)} lang={lang}>
                  <Packshot images={p.variants[0]!.images!.slice(0, 1)} lang={lang} />
                  <span>{p.short[lang]}</span>
                </A>
              </li>
            ),
          )}
      </ul>
      <Buttons actions={actions} lang={lang} />
    </Section>
  )
}
