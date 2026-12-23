import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The firm's drawings of its bags, each with a line that says what it shows. */
export const Types: React.FC<SectionProps & { items: { image: Media; label: string }[]; after?: string[] }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <ul className="types">
      {items.map((i) => (
        <li key={i.image.id}>
          <span className="type-drawing">
            <Picture media={i.image} />
          </span>
          <p>{joined(i.label)}</p>
        </li>
      ))}
    </ul>
    {after && <div className="prose"><Paragraphs text={after} /></div>}
  </Section>
)
