import React from 'react'
import { Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Partners: React.FC<SectionProps & { items: { name: string; text: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map((i) => (
        <li key={i.name}>
          <Picture media={i.image} />
          <h2 className="as-h3">{i.name}</h2>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
