import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The client list as the company shows it: logo and registered name. */
export const Clients: React.FC<SectionProps & { items: { name: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="clients">
      {items.map((c) => (
        <li key={c.name}>
          <Picture lang={section.lang} media={c.image} />
          {c.name}
        </li>
      ))}
    </ul>
  </Section>
)
