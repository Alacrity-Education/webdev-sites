import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media }

/** Cards: photo, name, one or two sentences. The whole card is the link. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className={`products products-${items.length % 2 ? 3 : items.length > 2 ? 4 : 2}`}>
        {items.map((i) => (
          <li className="product" key={i.href}>
            <span className="product-photo">
              <Picture media={i.image} sizes="(min-width: 60rem) 20rem, 90vw" />
            </span>
            <H>
              <A className="product-link" href={i.href}>
                {i.title}
              </A>
            </H>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
