import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The pages of a certificate; each opens at full size. */
export const Scans: React.FC<SectionProps & { items: { image: Media; label: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="scans">
      {items.map((i) => (
        <li key={i.label}>
          <a href={i.image.url}>
            <Picture media={i.image} />
            <span>
              {i.label}
              <span className="sr"> (opens the full-size picture)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
)
