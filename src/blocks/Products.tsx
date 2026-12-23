import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; id?: string; href?: string; text: string; image: Media; facts?: string[]; links?: Action[]; drawing?: boolean }

/** Product cards: photo on top, name, one paragraph, the figures that decide. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className={`products products-${items.length}`}>
        {items.map((i) => (
          <li className="product" id={i.id} key={i.title}>
            <div className={i.drawing ? 'product-photo product-drawing' : 'product-photo'}>
              <Picture media={i.image} />
            </div>
            <div className="product-text">
              <H>{i.href ? <A className="product-link" href={i.href}>{joined(i.title)}</A> : joined(i.title)}</H>
              <p>{joined(i.text)}</p>
              {i.facts && (
                <ul className="product-facts">
                  {i.facts.map((f) => (
                    <li key={f}>{joined(f)}</li>
                  ))}
                </ul>
              )}
              {i.links && (
                <ul className="product-links">
                  {i.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{joined(l.label)}</A>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
