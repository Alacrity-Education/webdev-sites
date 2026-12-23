import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Range = { title: string; items: { name: string; image: Media }[] }

/** Tile models by range. The published pictures are 160 px wide and are shown no larger. */
export const Models: React.FC<SectionProps & { ranges: Range[] }> = ({ ranges, ...section }) => (
  <Section {...section}>
    {ranges.map((r) => (
      <div className="group" key={r.title}>
        <h3>{r.title}</h3>
        <ul className="models">
          {r.items.map((i) => (
            <li key={i.name}>
              <Picture media={i.image} />
              {i.name}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)
