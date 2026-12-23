import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Small product pictures with their names, for the categories without a page of their own. */
export const Album: React.FC<SectionProps & { items: { image: Media; title: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="album">
      {items.map((i) => (
        <li key={i.title}>
          <Picture media={i.image} />
          <p>{joined(i.title)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
