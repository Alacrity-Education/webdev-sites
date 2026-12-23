import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Partner = { name: string; kind?: string; href: string; image: Media }

/** Partners with their logo, as the company lists them. */
export const Partners: React.FC<SectionProps & { items: Partner[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map((i) => (
        <li key={i.name}>
          <Picture media={i.image} />
          <h3>
            <A href={i.href}>{i.name}</A>
          </h3>
          {i.kind && <p>{i.kind}</p>}
        </li>
      ))}
    </ul>
  </Section>
)
