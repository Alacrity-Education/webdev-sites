import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Product = { title: string; href: string; text: string; image: Media; focus?: string }

/** The three product groups, each with an upright photo. */
export const Products: React.FC<SectionProps & { items: Product[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((p) => (
        <li key={p.href}>
          <A className="card" href={p.href}>
            <Picture focus={p.focus} media={p.image} />
            <h3>{joined(p.title)}</h3>
            <p>{joined(p.text)}</p>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
