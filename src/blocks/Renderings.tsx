import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The interior doors the company shows in its published technical approval, with the colour code under each. */
export const Renderings: React.FC<SectionProps & { items: { image: Media; code: string; colour: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="renderings">
      {items.map((i) => (
        <li key={i.image.id}>
          <Picture media={i.image} />
          <p>
            <strong>{i.code}</strong>
            {i.colour}
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
