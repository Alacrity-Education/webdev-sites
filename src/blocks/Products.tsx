import React from 'react'
import { FactList, type Fact } from '@/components/FactList'
import { joined, Md } from '@/components/Md'
import { PhotoRow } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Product = { id: string; title: string; text?: string[]; points?: string[]; facts?: Fact[]; photos: Media[]; caption?: string }

/** Products one under the other: name and data on the left, photographs on the right. */
export const Products: React.FC<SectionProps & { products: Product[] }> = ({ products, ...section }) => (
  <Section {...section}>
    <div className="products">
      {products.map((p) => (
        <article id={p.id} key={p.id}>
          <div className="product-text">
            <h3>{joined(p.title)}</h3>
            {p.text?.map((t) => (
              <p key={t}>
                <Md>{t}</Md>
              </p>
            ))}
            {p.points && (
              <ul className="bullets">
                {p.points.map((t) => (
                  <li key={t}>
                    <Md>{t}</Md>
                  </li>
                ))}
              </ul>
            )}
            {p.facts && <FactList items={p.facts} />}
          </div>
          <figure>
            <PhotoRow photos={p.photos} />
            {p.caption && <figcaption>{joined(p.caption)}</figcaption>}
          </figure>
        </article>
      ))}
    </div>
  </Section>
)
