import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Floors on the front page: one photo each, with the place and the published area. */
export const Works: React.FC<SectionProps & { items: { title: string; text: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {items.map((w) => (
        <li key={w.title}>
          <Picture media={w.image} />
          <h3>{joined(w.title)}</h3>
          <p>{joined(w.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
