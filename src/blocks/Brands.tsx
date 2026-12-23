import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text: string; href: string; image: Media }

/** The brands sold, each with a photo of one of its batteries. The whole card is the link. */
export const Brands: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((i) => (
        <li key={i.name}>
          <div className="brand-photo">
            <Picture media={i.image} />
          </div>
          <h3>
            <A href={i.href}>{i.name}</A>
          </h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)
