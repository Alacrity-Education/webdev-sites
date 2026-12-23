import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Scanned letters: each opens in full size. */
export const Letters: React.FC<SectionProps & { items: { title: string; text: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="letters">
      {items.map((i) => (
        <li key={i.title}>
          <a href={i.image.url}>
            <Picture media={i.image} />
          </a>
          <div>
            <h3>{joined(i.title)}</h3>
            <p>{joined(i.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
