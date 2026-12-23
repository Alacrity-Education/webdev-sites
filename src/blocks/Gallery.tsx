import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Image } from '@/types'
import { Section, type SectionProps } from './Section'

/** Printed sachets, one group per picture, each with what it shows. */
export const Gallery: React.FC<SectionProps & { items: { title: string; image: Image }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {items.map((i) => (
        <li key={i.image.url}>
          <figure>
            <div className="gallery-shot">
              <Picture image={i.image} />
            </div>
            <figcaption>{joined(i.title)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
