import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Product = { name: string; photo?: Media; text: string[]; specs?: Fact[]; points?: string[] }

/** Models of one category: picture at its own size, description, data and features. */
export const Products: React.FC<SectionProps & { items: Product[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="products">
      {items.map((p) => (
        <article key={p.name}>
          {p.photo && (
            <div className="shot">
              <Picture media={p.photo} />
            </div>
          )}
          <div className="product-text">
            <h2>{joined(p.name)}</h2>
            <Paragraphs text={p.text} />
            {p.specs && <FactList items={p.specs} />}
            {p.points && (
              <ul className="bullets">
                {p.points.map((x) => (
                  <li key={x}>{joined(x)}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  </Section>
)
