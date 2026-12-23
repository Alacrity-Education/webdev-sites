import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const People: React.FC<SectionProps & { items: { name: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <Picture media={p.image} />
          <h3>{p.name}</h3>
        </li>
      ))}
    </ul>
  </Section>
)
