import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Small product pictures, never enlarged, with model and type. */
export const Machines: React.FC<SectionProps & { items: { model: string; type: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="machines">
      {items.map((i) => (
        <li key={i.model}>
          <span>
            <Picture media={i.image} />
          </span>
          <h3>{i.model}</h3>
          <p>{i.type}</p>
        </li>
      ))}
    </ul>
  </Section>
)
