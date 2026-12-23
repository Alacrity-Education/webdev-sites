import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; image: Media; focus?: string }

/** The two finishes side by side, and what the pergolas are made of. */
export const Finishes: React.FC<SectionProps & { items: Item[]; facts: { label: string; value: string }[] }> = ({ items, facts, ...section }) => (
  <Section {...section}>
    <div className="finishes">
      {items.map((i, n) => (
        <figure key={n}>
          <Picture focus={i.focus} media={i.image} />
          <figcaption>
            <h3>{i.title}</h3>
            <p>{joined(i.text)}</p>
          </figcaption>
        </figure>
      ))}
      <dl className="facts">
        {facts.map((f, n) => (
          <div key={n}>
            <dt>{f.label}</dt>
            <dd>{joined(f.value)}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
)
