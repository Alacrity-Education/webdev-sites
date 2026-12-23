import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Partner logos, at their published size. */
export const Logos: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <ul className="logos">
      {images.map((m) => (
        <li key={m.id}>
          <Picture media={m} />
        </li>
      ))}
    </ul>
  </Section>
)
