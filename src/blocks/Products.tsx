import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; focus?: string }

/** The product pages, each with a small arched window. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards cards-3">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card product" href={i.href}>
            <Picture focus={i.focus} media={i.image} />
            <div>
              <h3>{joined(i.title)}</h3>
              <p>{joined(i.text)}</p>
            </div>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
