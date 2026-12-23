import React from 'react'
import { Captioned } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** A row of captioned photos. */
export const Photos: React.FC<SectionProps & { items: Photo[] }> = ({ items, ...head }) => (
  <Section {...head}>
    <div className="photo-row">
      {items.map((p) => (
        <Captioned key={p.image.id} photo={p} />
      ))}
    </div>
  </Section>
)
