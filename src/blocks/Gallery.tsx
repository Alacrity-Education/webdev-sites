import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Small photos in a row, never wider than their own size on the original page. */
export const Gallery: React.FC<SectionProps & { items: Media[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {items.map((m) => (
        <li key={m.id}>
          <Picture media={m} />
        </li>
      ))}
    </ul>
  </Section>
)
