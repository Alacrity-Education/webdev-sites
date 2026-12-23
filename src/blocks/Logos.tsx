import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Logos of clients and partners, as the farm shows them. */
export const Logos: React.FC<SectionProps & { items: Media[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="logos">
      {items.map((m) => (
        <li key={m.id}>
          <Picture media={m} />
        </li>
      ))}
    </ul>
  </Section>
)
