import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Small published marks (certification, funding, logo), at the size they are published. */
export const Marks: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <div className="marks">
      {images.map((m) => (
        <Picture key={m.id} media={m} />
      ))}
    </div>
  </Section>
)
