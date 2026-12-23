import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos of the work of the firm, never larger than the originals (360 × 480 px). */
export const Works: React.FC<SectionProps & { photos: Media[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {photos.map((p) => (
        <li key={p.id}>
          <Picture lang={section.lang} media={p} />
        </li>
      ))}
    </ul>
  </Section>
)
